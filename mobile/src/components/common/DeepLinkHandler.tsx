import React, { useEffect } from 'react';
import { Linking, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const DeepLinkHandler: React.FC = () => {
    const navigation = useNavigation<any>();

    useEffect(() => {
        const handleDeepLink = (url: string) => {
            console.log('Deep link received:', url);
            
            if (url.includes('reset-password') || url.includes('verify-email')) {
                // Extract token from URL
                let token, status, screenName;
                
                if (url.includes('reset-password')) {
                    const urlObj = new URL(url.replace('faithconnect://', 'http://temp.com/'));
                    token = urlObj.searchParams.get('token');
                    screenName = 'ResetPassword';
                } else if (url.includes('verify-email')) {
                    const urlObj = new URL(url.replace('faithconnect://', 'http://temp.com/'));
                    token = urlObj.searchParams.get('token');
                    status = urlObj.searchParams.get('status');
                    screenName = 'VerifyEmail';
                }
                
                if (token) {
                    // Navigate to the correct screen in Auth stack
                    console.log(`Navigating to ${screenName} with token:`, token);
                    
                    if (screenName === 'ResetPassword') {
                        navigation.navigate('Auth', { screen: 'ResetPassword', params: { token } });
                    } else if (screenName === 'VerifyEmail') {
                        navigation.navigate('Auth', { screen: 'VerifyEmail', params: { token, status } });
                    }
                } else {
                    Alert.alert('Error', 'Invalid link - missing token');
                }
            }
        };

        // Handle initial URL (app opened from deep link)
        Linking.getInitialURL().then((url) => {
            if (url) {
                handleDeepLink(url);
            }
        });

        // Handle URL changes (app already running)
        const subscription = Linking.addEventListener('url', (event) => {
            handleDeepLink(event.url);
        });

        return () => {
            subscription?.remove();
        };
    }, [navigation]);

    return null; // This component doesn't render anything
};

export default DeepLinkHandler;
