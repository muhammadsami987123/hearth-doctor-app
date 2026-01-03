import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import { subscribeToAuth } from '../services/api';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface AuthContextType {
    user: User | null;
    loading: boolean;
}

const AuthContext = createContext<AuthContextType>({ user: null, loading: true });

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check for demo mode user in local storage first
        const checkDemoUser = async () => {
            try {
                const currentUser = await AsyncStorage.getItem('currentUser');
                if (currentUser) {
                    setUser(JSON.parse(currentUser) as any);
                    setLoading(false);
                    return;
                }
            } catch (error) {
                console.error('Error checking demo user:', error);
            }

            // If no demo user, subscribe to Firebase auth
            const unsubscribe = subscribeToAuth((authUser) => {
                setUser(authUser);
                setLoading(false);
            });

            return unsubscribe;
        };

        checkDemoUser();
    }, []);

    return (
        <AuthContext.Provider value={{ user, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
