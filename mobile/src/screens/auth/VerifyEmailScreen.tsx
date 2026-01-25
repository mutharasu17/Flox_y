import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    TouchableOpacity,
    Alert,
    ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRoute, useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { FaithConnectAPI } from '../../services/api/faithConnectAPI';

const VerifyEmailScreen = () => {
    const navigation = useNavigation<any>();
    const route = useRoute<any>();
    const { token, status } = route.params || {};
    
    const [loading, setLoading] = useState(true);
    const [verified, setVerified] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (token && status === 'success') {
            handleVerification();
        } else {
            setError('Invalid verification link');
            setLoading(false);
        }
    }, [token, status]);

    const handleVerification = async () => {
        try {
            // The verification is already handled by the backend redirect
            // We just need to show success and allow user to continue
            setVerified(true);
            setLoading(false);
        } catch (error: any) {
            setError('Verification failed. Please try again.');
            setLoading(false);
        }
    };

    const handleContinue = () => {
        navigation.navigate('Login');
    };

    const handleResendEmail = () => {
        Alert.alert(
            'Resend Email',
            'Would you like to request a new verification email?',
            [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Resend', onPress: () => navigation.navigate('SignUp') }
            ]
        );
    };

    if (loading) {
        return (
            <SafeAreaView style={styles.container}>
                <BackgroundGradient>
                    <View style={styles.content}>
                        <ActivityIndicator size="large" color="#22d3ee" />
                        <Text style={styles.loadingText}>Verifying your email...</Text>
                    </View>
                </BackgroundGradient>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <BackgroundGradient>
                <View style={styles.content}>
                    {verified ? (
                        <>
                            <View style={styles.iconContainer}>
                                <Ionicons name="checkmark-circle" size={80} color="#22d3ee" />
                            </View>
                            <Text style={styles.title}>Email Verified!</Text>
                            <Text style={styles.message}>
                                Your account has been successfully verified. You can now login and enjoy all features of Floxy.
                            </Text>
                            <TouchableOpacity style={styles.button} onPress={handleContinue}>
                                <Text style={styles.buttonText}>Continue to Login</Text>
                            </TouchableOpacity>
                        </>
                    ) : (
                        <>
                            <View style={styles.iconContainer}>
                                <Ionicons name="alert-circle" size={80} color="#ef4444" />
                            </View>
                            <Text style={styles.title}>Verification Failed</Text>
                            <Text style={styles.message}>{error}</Text>
                            <TouchableOpacity style={styles.button} onPress={handleResendEmail}>
                                <Text style={styles.buttonText}>Request New Email</Text>
                            </TouchableOpacity>
                        </>
                    )}
                </View>
            </BackgroundGradient>
        </SafeAreaView>
    );
};

// Helper component for background gradient
const BackgroundGradient = ({ children }: { children: React.ReactNode }) => (
    <LinearGradient
        colors={['#0f172a', '#1e293b', '#334155']}
        style={styles.background}
    >
        {children}
    </LinearGradient>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    background: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 30,
        maxWidth: 400,
    },
    iconContainer: {
        marginBottom: 30,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#fff',
        textAlign: 'center',
        marginBottom: 20,
    },
    message: {
        fontSize: 16,
        color: '#94a3b8',
        textAlign: 'center',
        marginBottom: 40,
        lineHeight: 24,
    },
    loadingText: {
        fontSize: 16,
        color: '#94a3b8',
        textAlign: 'center',
        marginTop: 20,
    },
    button: {
        backgroundColor: '#22d3ee',
        paddingVertical: 16,
        paddingHorizontal: 40,
        borderRadius: 25,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 8,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});

export default VerifyEmailScreen;
