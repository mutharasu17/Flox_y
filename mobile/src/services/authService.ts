import {
    signInWithCredential,
    GoogleAuthProvider,
    onAuthStateChanged,
    signOut as firebaseSignOut,
    User
} from 'firebase/auth';
import axios from 'axios';
import { auth } from './firebaseConfig';
import { useAuthStore } from '../store/useAuthStore';

// API URL - should be in env
const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:5000/api';

export const authService = {
    // Initialize Auth Listener
    init: () => {
        return onAuthStateChanged(auth, async (firebaseUser) => {
            const { setUser, setToken, setServerUser } = useAuthStore.getState();

            if (firebaseUser) {
                setUser(firebaseUser);
                try {
                    // Sync with backend
                    const token = await firebaseUser.getIdToken();
                    const response = await axios.post(`${API_URL}/auth/sync-firebase-user`, {
                        firebaseUID: firebaseUser.uid,
                        email: firebaseUser.email,
                        username: firebaseUser.displayName || undefined
                    }, {
                        headers: { Authorization: `Bearer ${token}` } // Send Firebase token to exchange or verify
                    });

                    if (response.data.success) {
                        setToken(response.data.token); // Store backend JWT
                        setServerUser(response.data.user);
                    }
                } catch (error) {
                    console.error("Auth sync error:", error);
                }
            } else {
                setUser(null);
                setToken(null);
                setServerUser(null);
            }
        });
    },

    logout: async () => {
        try {
            await firebaseSignOut(auth);
            useAuthStore.getState().logout();
        } catch (error) {
            console.error("Logout error:", error);
        }
    }
};
