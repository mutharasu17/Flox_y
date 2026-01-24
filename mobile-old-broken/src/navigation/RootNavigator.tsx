import React, { useEffect, useState } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../services/firebase/config';
import { checkUsernameSetup } from '../services/auth/authService';
import { useAuthStore } from '../stores/authStore';
import AuthNavigator from './AuthNavigator';
import MainTabNavigator from './MainTabNavigator';
import ChatNavigator from './ChatNavigator';
import UsernameSetupScreen from '../screens/auth/UsernameSetupScreen';
import { Loading } from '../components/ui/Loading';
import { onUsernameRequired } from '../services/api/faithConnectAPI';

const Stack = createStackNavigator();

export default function RootNavigator() {
    const { user, setUser, isLoading, setIsLoading } = useAuthStore();
    const [initializing, setInitializing] = useState(true);
    const [needsUsername, setNeedsUsername] = useState(false);

    useEffect(() => {
        // 1. Listen for Auth State Changes
        const unsubscribeAuth = onAuthStateChanged(auth, async (authUser) => {
            if (authUser) {
                // User logged in, check username status from Firestore
                setUser(authUser);
                try {
                    const hasUsername = await checkUsernameSetup(authUser);
                    setNeedsUsername(!hasUsername);
                } catch (e) {
                    console.error("Failed to check username setup", e);
                    // Defensive: default to false to allow access if check fails, 
                    // relying on API interceptor to catch later if critical.
                    setNeedsUsername(false);
                }
            } else {
                // User logged out
                setUser(null);
                setNeedsUsername(false);
            }

            if (initializing) {
                setInitializing(false);
                setIsLoading(false);
            }
        });

        // 2. Listen for API 426 Username Required events
        const unsubscribeInterceptor = onUsernameRequired(() => {
            if (user) {
                setNeedsUsername(true);
            }
        });

        return () => {
            unsubscribeAuth();
            unsubscribeInterceptor();
        };
    }, [user]);

    if (initializing || isLoading) return <Loading />;

    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            {!user ? (
                // No User -> Auth Flow
                <Stack.Screen name="Auth" component={AuthNavigator} />
            ) : needsUsername ? (
                // User exists but Needs Username -> Force Setup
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
