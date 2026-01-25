import React, { useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../services/firebase/config';
import { checkUsernameSetup } from '../services/auth/authService';
import { useAuthStore } from '../stores/authStore';
import AuthNavigator from './AuthNavigator';
import MainTabNavigator from './MainTabNavigator';
import ChatNavigator from './ChatNavigator';
import UsernameSetupScreen from '../screens/auth/UsernameSetupScreen';
import { Loading } from '../components/ui/Loading';
import { onUsernameRequired, FaithConnectAPI } from '../services/api/faithConnectAPI';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
    const { user, setUser, hasUsername, setHasUsername, isNewUser, isLoading, setIsLoading } = useAuthStore();
    const [initializing, setInitializing] = useState(true);

    useEffect(() => {
        // 1. Listen for Auth State Changes
        const unsubscribeAuth = onAuthStateChanged(auth, async (authUser) => {
            if (authUser) {
                setUser(authUser);

                // 1. Sync user data to Prisma in background (Handles old users logging in)
                FaithConnectAPI.syncUser({
                    firebaseUID: authUser.uid,
                    email: authUser.email || '',
                    displayName: authUser.displayName || '',
                }).catch(err => console.log('Background sync failed (likely already exists):', err.message));

                // 2. Background check to verify if username is set
                checkUsernameSetup(authUser)
                    .then(setHasUsername)
                    .catch(() => setHasUsername(false));
            } else {
                setUser(null);
                setHasUsername(false);
            }

            setInitializing(false);
            setIsLoading(false);
        });

        // 2. Listen for API 426 Username Required events
        const unsubscribeInterceptor = onUsernameRequired(() => {
            setHasUsername(false);
        });

        return () => {
            unsubscribeAuth();
            unsubscribeInterceptor();
        };
    }, []);

    if (initializing || isLoading) return <Loading />;

    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            {!user ? (
                // No User -> Auth Flow
                <Stack.Screen name="Auth" component={AuthNavigator} />
            ) : (!hasUsername && isNewUser) ? (
                // User exists but Needs Username (ONLY FOR SIGNUPS) -> Force Setup
                <Stack.Screen name="UsernameSetup" component={UsernameSetupScreen} />
            ) : (
                // User + Username -> Main App
                <>
                    <Stack.Screen name="Main" component={MainTabNavigator} />
                    <Stack.Screen name="Chat" component={ChatNavigator} />
                </>
            )}
        </Stack.Navigator>
    );
}
