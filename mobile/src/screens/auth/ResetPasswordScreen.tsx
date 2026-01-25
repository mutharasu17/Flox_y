import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Chrome as GoogleIcon, Instagram, Twitter as XIcon, Music as TikTokIcon, Settings, User } from 'lucide-react-native';
import { BackgroundGradient } from '../../components/common/BackgroundGradient';
import { GlassInput } from '../../components/common/GlassInput';
import { LinearGradient } from 'expo-linear-gradient';
import { FaithConnectAPI } from '../../services/api/faithConnectAPI';
import Animated, { FadeInUp, FadeInDown, useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing } from 'react-native-reanimated';

export default function ResetPasswordScreen() {
    const navigation = useNavigation<any>();
    const route = useRoute<any>();
    const { token } = route.params || {};
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);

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

    useEffect(() => {
        if (!token) {
            Alert.alert('Error', 'Invalid reset link', [
                { text: 'OK', onPress: () => navigation.navigate('Login') }
            ]);
        }
    }, [token, navigation]);

    const handleReset = async () => {
        if (!newPassword || newPassword.length < 6) {
            Alert.alert('Error', 'Password must be at least 6 characters');
            return;
        }

        if (newPassword !== confirmPassword) {
            Alert.alert('Error', 'Passwords do not match');
            return;
        }

        setLoading(true);
        try {
            await FaithConnectAPI.resetPassword({ token, newPassword });
            Alert.alert(
                'Success',
                'Your password has been updated. Please login with your new password.',
                [{ text: 'Login', onPress: () => navigation.navigate('Login') }]
            );
        } catch (error: any) {
            console.error('Final Reset Error:', error);
            const msg = error.response?.data?.message || 'Failed to update password';
            Alert.alert('Reset Failed', msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <BackgroundGradient>
            <SafeAreaView style={styles.container}>
                {/* Header with Settings and Back */}
                <View style={styles.topBar}>
                    <TouchableOpacity style={styles.iconButton} onPress={() => navigation.navigate('Login')}>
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
                            <Text style={styles.title}>New Password</Text>
                            <Text style={styles.subtitle}>Enter a strong password for your account</Text>
                        </Animated.View>

                        {/* Form */}
                        <View style={styles.formContainer}>
                            <GlassInput
                                placeholder="New Password"
                                value={newPassword}
                                onChangeText={setNewPassword}
                                secureTextEntry
                                autoCapitalize="none"
                            />
                            <GlassInput
                                placeholder="Confirm Password"
                                value={confirmPassword}
                                onChangeText={setConfirmPassword}
                                secureTextEntry
                                autoCapitalize="none"
                            />

                            <TouchableOpacity
                                onPress={handleReset}
                                activeOpacity={0.8}
                                style={[styles.signInButton, loading && styles.buttonDisabled]}
                                disabled={loading}
                            >
                                <LinearGradient
                                    colors={['#22d3ee', '#3b82f6']}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    style={styles.gradientButton}
                                >
                                    {loading ? (
                                        <ActivityIndicator color="#fff" />
                                    ) : (
                                        <Text style={styles.buttonText}>Update Password</Text>
                                    )}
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
};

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
