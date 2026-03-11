import './src/styles/global.css';
import React, { useState } from 'react';
import { View, StyleSheet, StatusBar as RNStatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import RootNavigator from './src/navigation/RootNavigator';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider } from './src/context/AppContext';
import DeepLinkHandler from './src/components/common/DeepLinkHandler';
import JellySplash from './src/components/common/JellySplash';
import * as Linking from 'expo-linking';

// Deep Linking Configuration
const linking = {
    prefixes: [Linking.createURL('/'), 'faithconnect://', 'exp://'],
    config: {
        screens: {
            Auth: {
                initialRouteName: 'Login',
                screens: {
                    Login: 'login',
                    ForgotPassword: 'forgot-password',
                    ResetPassword: {
                        path: 'reset-password',
                        parse: {
                            token: (token) => `${token}`,
                        },
                    },
                    VerifyEmail: {
                        path: 'verify-email',
                        parse: {
                            token: (token) => `${token}`,
                            status: (status) => `${status}`,
                        },
                    },
                },
            },
        },
    },
};

export default function App() {
    const [splashVisible, setSplashVisible] = useState(true);

    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <SafeAreaProvider>
                <AppProvider>
                    <View style={styles.appContainer}>
                        <NavigationContainer linking={linking}>
                            <DeepLinkHandler />
                            <RootNavigator />
                            <RNStatusBar barStyle="light-content" />
                        </NavigationContainer>

                        {splashVisible && (
                            <View style={StyleSheet.absoluteFill} pointerEvents="none">
                                <JellySplash onFinish={() => setSplashVisible(false)} />
                            </View>
                        )}
                    </View>
                </AppProvider>
            </SafeAreaProvider>
        </GestureHandlerRootView>
    );
}

const styles = StyleSheet.create({
    appContainer: {
        flex: 1,
        backgroundColor: '#0a192f',
    },
});
