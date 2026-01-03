import { initializeApp, getApps } from "firebase/app";
import {
    initializeAuth,
    getReactNativePersistence,
    browserLocalPersistence,
    getAuth
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";

// Firebase configuration - Replace with your actual config from Firebase Console
const firebaseConfig = {
    apiKey: "AIzaSyDemoKey123456789", // Demo key - replace with real one
    authDomain: "healthlink-demo.firebaseapp.com",
    projectId: "healthlink-demo",
    storageBucket: "healthlink-demo.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abc123def456"
};

// Check if Firebase is already initialized
let app;
let auth;
let db;

try {
    if (getApps().length === 0) {
        app = initializeApp(firebaseConfig);

        // Persistence configuration based on platform
        const persistence = Platform.OS === 'web'
            ? browserLocalPersistence
            : getReactNativePersistence(AsyncStorage);

        auth = initializeAuth(app, {
            persistence: persistence
        });

        db = getFirestore(app);
    } else {
        app = getApps()[0];
        auth = getAuth(app);
        db = getFirestore(app);
    }
} catch (error) {
    console.warn("Firebase initialization error:", error);
    // Firebase will be in demo mode - app will use local storage only
}

export { auth, db };
export default app;
