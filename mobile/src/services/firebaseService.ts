import { initializeApp, getApps, getApp } from 'firebase/app';
import {
    getAuth,
    signInWithEmailAndPassword,
    signOut as fbSignOut,
    onAuthStateChanged,
    User
} from 'firebase/auth';
import {
    getFirestore,
    collection,
    getDocs,
    query,
    orderBy,
    addDoc,
    serverTimestamp
} from 'firebase/firestore';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';

// 1. Configure Firebase Credentials
// Replace with your actual config or use environment variables
const firebaseConfig = {
    apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
    // measurementId: "G-..." // Optional
};

// Initialize App (Singleton pattern to avoid duplicate init errors)
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Initialize Services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// Service Definition
export const firebaseService = {

    // --- AUTH METHODS ---

    /**
     * Initialize auth listener and sync with AsyncStorage
     */
    initAuthListener: (callback: (user: User | null) => void) => {
        return onAuthStateChanged(auth, async (user) => {
            if (user) {
                await AsyncStorage.setItem('firebaseUID', user.uid);
            } else {
                await AsyncStorage.removeItem('firebaseUID');
            }
            callback(user);
        });
    },

    /**
     * Login with email/password
     */
    login: async (email: string, pass: string) => {
        try {
            const creds = await signInWithEmailAndPassword(auth, email, pass);
            return { success: true, user: creds.user };
        } catch (error: any) {
            return { success: false, error: error.message };
        }
    },

    /**
     * Logout
     */
    logout: async () => {
        try {
            await fbSignOut(auth);
            await AsyncStorage.removeItem('firebaseUID');
            return { success: true };
        } catch (error: any) {
            return { success: false, error: error.message };
        }
    },

    // --- FIRESTORE METHODS ---

    /**
     * Fetch Sermons from Firestore
     */
    getSermons: async () => {
        try {
            const q = query(collection(db, 'sermons'), orderBy('date', 'desc'));
            const snapshot = await getDocs(q);
            return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        } catch (error) {
            console.error('Error fetching sermons:', error);
            throw error;
        }
    },

    /**
     * Fetch Events from Firestore
     */
    getEvents: async () => {
        try {
            const q = query(collection(db, 'events'), orderBy('date', 'asc'));
            const snapshot = await getDocs(q);
            return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        } catch (error) {
            console.error('Error fetching events:', error);
            throw error;
        }
    },

    // --- STORAGE METHODS ---

    /**
     * Upload Profile Image
     * @param uri Local file URI from ImagePicker
     * @param uid User ID
     */
    uploadProfileImage: async (uri: string, uid: string) => {
        try {
            // 1. Fetch the image data
            const response = await fetch(uri);
            const blob = await response.blob();

            // 2. Create a reference
            const filename = `profile_${uid}_${Date.now()}.jpg`;
            const storageRef = ref(storage, `profiles/${filename}`);

            // 3. Upload
            await uploadBytes(storageRef, blob);

            // 4. Get Download URL
            const downloadURL = await getDownloadURL(storageRef);
            return downloadURL;
        } catch (error) {
            console.error('Error uploading image:', error);
            throw error;
        }
    },
};
