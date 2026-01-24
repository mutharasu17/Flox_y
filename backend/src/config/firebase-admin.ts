import * as admin from 'firebase-admin';
import * as path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const require = createRequire(import.meta.url);

try {
    const serviceAccountPath = path.resolve(__dirname, '../../serviceAccountKey.json');
    const serviceAccount = require(serviceAccountPath);

    if (admin.apps.length === 0) {
        admin.initializeApp({
            credential: admin.credential.cert(serviceAccount),
            databaseURL: "https://faith-connect-c492d-default-rtdb.firebaseio.com",
            storageBucket: "faith-connect-c492d.appspot.com"
        });
        console.log('✅ Firebase Admin SDK (TS) initialized successfully!');
    }
} catch (error: any) {
    console.warn('⚠️ Firebase Admin (TS) initialization warning:', error.message);
}

export const firebaseAdmin = admin;
