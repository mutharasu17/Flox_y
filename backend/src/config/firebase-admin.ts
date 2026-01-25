import { initializeApp, cert, getApps, getApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import { getStorage } from 'firebase-admin/storage';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

let app;
try {
    // Force use environment variables if available
    if (process.env.FIREBASE_PROJECT_ID && process.env.FIREBASE_CLIENT_EMAIL && process.env.FIREBASE_PRIVATE_KEY) {
        const serviceAccount = {
            projectId: process.env.FIREBASE_PROJECT_ID,
            clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
            privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n')
        };

        if (getApps().length === 0) {
            app = initializeApp({
                credential: cert(serviceAccount),
                databaseURL: `https://${process.env.FIREBASE_PROJECT_ID}-default-rtdb.firebaseio.com`,
                storageBucket: `${process.env.FIREBASE_PROJECT_ID}.appspot.com`
            });
            console.log('✅ Firebase Admin SDK initialized with environment variables!');
        } else {
            app = getApp();
        }
    } else {
        throw new Error('Firebase environment variables not set');
    }
} catch (error: any) {
    console.warn('⚠️ Firebase Admin initialization failed:', error.message);
    console.warn('👉 Please set FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY in your .env file');
    
    // Initialize without credentials (will fail for auth operations)
    if (getApps().length === 0) {
        app = initializeApp({
            projectId: 'faith-connect-c492d'
        });
    } else {
        app = getApp();
    }
}

export const adminAuth = getAuth(app);
export const adminDb = getFirestore(app);
export const adminStorage = getStorage(app);
export { app as firebaseAdmin };
