import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Chrome as GoogleIcon, Instagram, Twitter as XIcon, Music as TikTokIcon, Settings, User } from 'lucide-react-native';
import { BackgroundGradient } from '../../components/common/BackgroundGradient';
import { GlassInput } from '../../components/common/GlassInput';
import { LinearGradient } from 'expo-linear-gradient';
import { FaithConnectAPI } from '../../services/api/faithConnectAPI';
import Animated, { FadeInUp, FadeInDown, useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing } from 'react-native-reanimated';

export default function ForgotPasswordScreen() {
    const [email, setEmail] = useState('');
    const navigation = useNavigation<any>();

    // Animation values
    const scaleValue = useSharedValue(0.8);
    const opacityValue = useSharedValue(0);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{ scale: scaleValue.value }],
            opacity: opacityValue.value,
        };
    });

    React.useEffect(() => {
        scaleValue.value = withRepeat(
            withTiming(1.05, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
            -1,
            true
        );
        opacityValue.value = withTiming(1, { duration: 1500, easing: Easing.out(Easing.ease) });
    }, []);

    const handleResetPassword = async () => {
        if (!email) {
            Alert.alert('Error', 'Please enter your email');
            return;
        }

        // Optimistic UI - Show success immediately
        Alert.alert(
            '✅ Check Your Email',
            'We\'ve sent a password reset link to your email. Click the link in the email to reset your password.',
            [{ text: 'OK', onPress: () => navigation.goBack() }]
        );

        // Background API call (non-blocking)
        FaithConnectAPI.forgotPassword(email)
            .then(response => {
                const { devToken } = response.data;
                if (devToken) {
                    // Development mode - show option to jump to reset screen
                    Alert.alert(
                        '✅ Success (Dev Mode)',
                        'Email configured for development. Would you like to jump to the Reset screen?',
                        [
                            { text: 'Cancel', style: 'cancel' },
                            { text: 'Test Reset', onPress: () => navigation.navigate('ResetPassword', { token: devToken }) }
                        ]
                    );
                }
            })
            .catch(error => {
                console.error('Background forgot password failed:', error);
            });
    };

    return (
        <BackgroundGradient>
            <SafeAreaView style={styles.container}>
                {/* Header with Settings and Back */}
                <View style={styles.topBar}>
                    <TouchableOpacity style={styles.iconButton} onPress={() => navigation.goBack()}>
                        <Settings stroke="#fff" size={24} strokeWidth={2} />
                    </TouchableOpacity>
                    <TouchableOpacity 
                        style={styles.signUpButton}
                        onPress={() => navigation.navigate('Login')}
                    >
                        <User stroke="#fff" size={16} strokeWidth={2} />
                        <Text style={styles.signUpButtonText}>Sign In</Text>
                    </TouchableOpacity>
                </View>

                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.container}
                >
                    <ScrollView contentContainerStyle={styles.scrollContent} style={styles.container}>
                        {/* Welcome Animation */}
                        <Animated.View entering={FadeInDown.duration(1000).delay(200)} style={[styles.welcomeContainer, animatedStyle]}>
                            <Text style={styles.welcomeText}>Welcome to</Text>
                            <Text style={styles.universeText}>New Universe</Text>
                        </Animated.View>

                        <Animated.View entering={FadeInUp.duration(1000)} style={styles.header}>
                            <Text style={styles.title}>Reset Password</Text>
                            <Text style={styles.subtitle}>Enter your email to receive reset instructions</Text>
                        </Animated.View>

                        {/* Form */}
                        <View style={styles.formContainer}>
                            <GlassInput
                                placeholder="Enter your email"
                                value={email}
                                onChangeText={setEmail}
                                keyboardType="email-address"
                            />

                            <TouchableOpacity
                                onPress={handleResetPassword}
                                activeOpacity={0.8}
                                style={styles.signInButton}
                            >
                                <LinearGradient
                                    colors={['#22d3ee', '#3b82f6']}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    style={styles.gradientButton}
                                >
                                    <Text style={styles.buttonText}>Send Reset Link</Text>
                                </LinearGradient>
                            </TouchableOpacity>
                        </View>

                        {/* Social Login */}
                        <View style={styles.socialContainer}>
                            <Text style={styles.socialText}>or contact support</Text>
                            <View style={styles.socialButtons}>
                                <TouchableOpacity style={styles.socialIconButton}>
                                    <GoogleIcon stroke="#fff" size={20} strokeWidth={2} />
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.socialIconButton}>
                                    <Instagram stroke="#fff" size={20} strokeWidth={2} />
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.socialIconButton}>
                                    <XIcon stroke="#fff" size={20} strokeWidth={2} />
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.socialIconButton}>
                                    <TikTokIcon stroke="#fff" size={20} strokeWidth={2} />
                                </TouchableOpacity>
                            </View>
                        </View>
                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </BackgroundGradient>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    topBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 10,
    },
    iconButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    signUpButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    signUpButtonText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
        marginLeft: 6,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 32,
        paddingTop: 20,
    },
    welcomeContainer: {
        alignItems: 'center',
        marginBottom: 32,
    },
    welcomeText: {
        color: '#ffffff',
        fontSize: 28,
        fontWeight: '300',
        marginBottom: 4,
        textAlign: 'center',
    },
    universeText: {
        color: '#22d3ee',
        fontSize: 32,
        fontWeight: 'bold',
        textAlign: 'center',
        textShadowColor: 'rgba(34, 211, 238, 0.5)',
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 20,
    },
    header: {
        alignItems: 'center',
        marginBottom: 48,
    },
    title: {
        color: '#fff',
        fontSize: 48,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    subtitle: {
        color: '#94a3b8',
        fontSize: 16,
        marginTop: 8,
        textAlign: 'center',
    },
    formContainer: {
        marginBottom: 40,
    },
    signInButton: {
        marginTop: 20,
    },
    gradientButton: {
        padding: 18,
        borderRadius: 16,
        alignItems: 'center',
        shadowColor: '#22d3ee',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 10,
        elevation: 10,
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 18,
    },
    socialContainer: {
        alignItems: 'center',
        marginTop: 'auto',
        paddingBottom: 40,
    },
    socialText: {
        color: '#94a3b8',
        fontSize: 16,
        marginBottom: 20,
        textAlign: 'center',
    },
    socialButtons: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 20,
    },
    socialIconButton: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    buttonDisabled: {
        opacity: 0.6,
    }
});
