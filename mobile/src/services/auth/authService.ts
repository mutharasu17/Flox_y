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
    } catch (error: any) {
        // Silently handle offline/network issues to avoid red-screening the user
        if (error.message?.includes('offline') || error.code === 'unavailable') {
            console.log('Firestore check skipped: Client is offline');
            return true; // Bypass setup check if offline
        }
        console.warn('Check username setup check failed:', error.message);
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
    try {
        const response = await FaithConnectAPI.checkUsernameAvailability(normalized);
        return response.data.available;
    } catch (error: any) {
        // If the backend check fails (e.g. 404 or network issue), 
        // fallback to TRUE so we don't block the user with a false "Claimed" message.
        // The final setup call will still validate uniqueness on the server.
        console.warn('Backend availability check failed, falling back to true:', error.message);
        return true;
    }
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

    // 2. & 3. Backend Sync AND Firestore Write in Parallel
    try {
        const userDocRef = doc(db, 'users', user.uid);

        await Promise.all([
            // Backend Sync
            FaithConnectAPI.setupUsername({
                firebaseUID: user.uid,
                username: normalized,
                email: user.email || undefined,
                displayName: user.displayName || undefined,
            }),
            // Firestore Write
            setDoc(
                userDocRef,
                {
                    username: normalized,
                    searchKey: normalized,
                    updatedAt: serverTimestamp(),
                    email: user.email,
                    displayName: user.displayName,
                },
                { merge: true }
            )
        ]);
    } catch (error: any) {
        console.error('Setup username failed:', error);
        if (error.response?.data?.message) {
            throw new Error(error.response.data.message);
        }
        throw new Error('Failed to complete setup. Please try again.');
    }
}
