import { db, auth } from '../firebase/config';
import { doc, getDoc, setDoc, collection, query, where, getDocs, serverTimestamp } from 'firebase/firestore';
import { FaithConnectAPI } from '../api/faithConnectAPI';
import { User } from 'firebase/auth';

/**
 * Checks if the user has a username set in Firestore
 */
export async function checkUsernameSetup(user: User): Promise<boolean> {
    try {
        const userDocRef = doc(db, 'users', user.uid);
        const userSnap = await getDoc(userDocRef);
        if (userSnap.exists()) {
            const data = userSnap.data();
            return !!data.username;
        }
        return false;
    } catch (error) {
        console.error('Check username setup failed:', error);
        return false;
    }
}

/**
 * Ensures username exists or throws a specific error
 */
export async function ensureUsernameOrThrow(user: User): Promise<void> {
    const hasUsername = await checkUsernameSetup(user);
    if (!hasUsername) {
        throw new Error('USERNAME_REQUIRED');
    }
}

/**
 * Checks if a username is available in Firestore
 * (Client-side optimization before hitting backend)
 */
export async function checkUsernameAvailability(username: string): Promise<boolean> {
    const normalized = username.toLowerCase().trim();
    const usersRef = collection(db, 'users');
    const q = query(usersRef, where('username', '==', normalized));
    const snapshot = await getDocs(q);
    return snapshot.empty;
}

/**
 * Sets up username:
 * 1. Checks availability
 * 2. Syncs to Backend (Prisma)
 * 3. Updates Firestore
 */
export async function setupUsername(username: string): Promise<void> {
    const user = auth.currentUser;
    if (!user) throw new Error('No authenticated user');

    const normalized = username.toLowerCase().trim();

    // 1. Availability Check
    const available = await checkUsernameAvailability(normalized);
    if (!available) throw new Error('Username is already taken');

    // 2. Backend Sync (Authoritative)
    try {
        await FaithConnectAPI.setupUsername({
            firebaseUID: user.uid,
            username: normalized,
            email: user.email || undefined,
            displayName: user.displayName || undefined,
        });
    } catch (error: any) {
        if (error.response && error.response.data && error.response.data.message) {
            throw new Error(error.response.data.message);
        }
        throw new Error('Failed to set username on server.');
    }

    // 3. Firestore Write
    const userDocRef = doc(db, 'users', user.uid);
    await setDoc(
        userDocRef,
        {
            username: normalized,
            searchKey: normalized,
            updatedAt: serverTimestamp(),
            email: user.email,
            displayName: user.displayName,
        },
        { merge: true }
    );
}
