import { initializeApp, getApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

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

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
