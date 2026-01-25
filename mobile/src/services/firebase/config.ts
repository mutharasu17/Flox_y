import { FirebaseApp, initializeApp, getApps, getApp } from 'firebase/app';
import { Auth, getAuth, initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { Firestore, getFirestore, initializeFirestore } from 'firebase/firestore';
import { FirebaseStorage, getStorage } from 'firebase/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Replace with your actual Firebase config
const firebaseConfig = {
    apiKey: "AIzaSyAN7aH9x94Z9YuxHRg_cpln2UTZdgN-puE",
    authDomain: "faith-connect-c492d.firebaseapp.com",
    databaseURL: "https://faith-connect-c492d-default-rtdb.firebaseio.com",
    projectId: "faith-connect-c492d",
    storageBucket: "faith-connect-c492d.firebasestorage.app",
    messagingSenderId: "510615012506",
    appId: "1:510615012506:web:434938661888f064f28b23",
    measurementId: "G-VQ594EZ18Z"
};

let app: FirebaseApp;
let auth: Auth;

if (getApps().length === 0) {
    app = initializeApp(firebaseConfig);
    auth = initializeAuth(app, {
        persistence: getReactNativePersistence(AsyncStorage)
    });
} else {
    app = getApp();
    auth = getAuth(app);
}

// Fixed connectivity issue for Firestore in React Native
const getDb = (app: FirebaseApp) => {
    try {
        return initializeFirestore(app, {
            experimentalForceLongPolling: true,
        });
    } catch (e) {
        return getFirestore(app);
    }
};

const db: Firestore = getDb(app);
const storage: FirebaseStorage = getStorage(app);

export { auth, db, storage };
