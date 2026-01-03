import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged, User, updateProfile } from 'firebase/auth';
import { collection, query, where, getDocs, doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from './firebase';
import { MOCK_DOCTORS } from '../utils/matching';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Demo mode flag - set to true if Firebase is not configured
const DEMO_MODE = true;

// AUTH SERVICES
export const loginUser = async (email: string, pass: string) => {
    if (DEMO_MODE) {
        // Demo mode: simulate login with local storage
        const storedUser = await AsyncStorage.getItem(`demo_user_${email}`);
        if (!storedUser) {
            throw new Error('User not found. Please sign up first.');
        }
        const userData = JSON.parse(storedUser);
        if (userData.password !== pass) {
            throw new Error('Invalid password');
        }
        await AsyncStorage.setItem('currentUser', JSON.stringify(userData));
        await AsyncStorage.setItem('userProfile', JSON.stringify(userData));
        return { user: userData };
    }

    const userCredential = await signInWithEmailAndPassword(auth, email, pass);
    const userDoc = await getDoc(doc(db, 'users', userCredential.user.uid));
    if (userDoc.exists()) {
        await AsyncStorage.setItem('userProfile', JSON.stringify(userDoc.data()));
    }
    return userCredential;
};

export const registerUser = async (email: string, pass: string, fullName?: string) => {
    if (DEMO_MODE) {
        // Demo mode: save user to local storage
        const userId = `demo_${Date.now()}`;
        const userProfile = {
            uid: userId,
            email: email,
            password: pass, // In demo mode only - never store passwords in production!
            fullName: fullName || '',
            createdAt: new Date().toISOString(),
        };

        await AsyncStorage.setItem(`demo_user_${email}`, JSON.stringify(userProfile));
        await AsyncStorage.setItem('currentUser', JSON.stringify(userProfile));
        await AsyncStorage.setItem('userProfile', JSON.stringify(userProfile));

        return { user: userProfile };
    }

    const userCredential = await createUserWithEmailAndPassword(auth, email, pass);

    if (fullName) {
        await updateProfile(userCredential.user, { displayName: fullName });
    }

    const userProfile = {
        uid: userCredential.user.uid,
        email: email,
        fullName: fullName || '',
        createdAt: new Date().toISOString(),
    };

    await setDoc(doc(db, 'users', userCredential.user.uid), userProfile);
    await AsyncStorage.setItem('userProfile', JSON.stringify(userProfile));

    return userCredential;
};

export const logoutUser = async () => {
    await AsyncStorage.removeItem('userProfile');
    await AsyncStorage.removeItem('currentUser');

    if (!DEMO_MODE) {
        return signOut(auth);
    }
};

export const subscribeToAuth = (callback: (user: User | null) => void) => {
    if (DEMO_MODE) {
        // Demo mode: check local storage for current user
        AsyncStorage.getItem('currentUser').then((userData) => {
            callback(userData ? JSON.parse(userData) : null);
        });
        return () => { }; // Return empty unsubscribe function
    }
    return onAuthStateChanged(auth, callback);
};

export const getUserProfile = async () => {
    try {
        const profile = await AsyncStorage.getItem('userProfile');
        return profile ? JSON.parse(profile) : null;
    } catch (error) {
        console.error('Error loading user profile:', error);
        return null;
    }
};

// FIRESTORE SERVICES
export interface Doctor {
    id: string;
    name: string;
    specialty: string;
    experience: number;
    location: string;
    verified: boolean;
    rating: number;
    about: string;
    fee: number;
}

export const fetchDoctors = async (specialty?: string): Promise<Doctor[]> => {
    if (DEMO_MODE) {
        // Demo mode: use mock data
        const mockData = MOCK_DOCTORS.map(d => ({
            ...d,
            about: "Dr. Ahmed is a top-rated specialist with years of experience in their field. They are highly recommended for patient care.",
            fee: 2500
        })) as Doctor[];

        if (specialty) {
            return mockData.filter(d => d.specialty === specialty);
        }
        return mockData;
    }

    try {
        const doctorsRef = collection(db, 'doctors');
        let q = query(doctorsRef);

        if (specialty) {
            q = query(doctorsRef, where('specialty', '==', specialty));
        }

        const snapshot = await getDocs(q);

        if (!snapshot.empty) {
            return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Doctor));
        }

        console.log("Using mock data fallback...");
        const mockData = MOCK_DOCTORS.map(d => ({
            ...d,
            about: "Dr. Ahmed is a top-rated specialist with years of experience in their field. They are highly recommended for patient care.",
            fee: 2500
        })) as Doctor[];

        if (specialty) {
            return mockData.filter(d => d.specialty === specialty);
        }
        return mockData;

    } catch (error) {
        console.error("Error fetching doctors:", error);
        return MOCK_DOCTORS as any;
    }
};
