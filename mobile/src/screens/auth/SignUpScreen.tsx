import React, { useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../../services/firebase/config';
import { BackgroundGradient } from '../../components/common/BackgroundGradient';
import { GlassInput } from '../../components/common/GlassInput';
import { LinearGradient } from 'expo-linear-gradient';
import { Chrome as GoogleIcon, Instagram, Twitter as XIcon, Music as TikTokIcon, Settings, User } from 'lucide-react-native';
import Animated, { FadeInUp, FadeInDown, useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing } from 'react-native-reanimated';
import { useAuthStore } from '../../stores/authStore';
import { FaithConnectAPI } from '../../services/api/faithConnectAPI';

export default function SignUpScreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [name, setName] = useState('');
    const navigation = useNavigation<any>();
    const setIsNewUser = useAuthStore(state => state.setIsNewUser);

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

    const handleSignUp = async () => {
        setIsNewUser(true);
        
        // Validate passwords match
        if (password !== confirmPassword) {
            alert('Passwords do not match');
            return;
        }
        
        // Validate password length
        if (password.length < 6) {
            alert('Password must be at least 6 characters');
            return;
        }
        
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            await updateProfile(user, { displayName: name });

            await setDoc(doc(db, 'users', user.uid), {
                email: user.email,
                displayName: name,
                createdAt: new Date(),
                uid: user.uid,
            });

            // Optimistic UI - Show success immediately
            Alert.alert(
                '✅ Account Created!',
                'Your account has been created successfully. Please check your email to verify your account.',
                [
                    { text: 'OK', onPress: () => navigation.navigate('Login') }
                ]
            );

            // Background sync (non-blocking)
            FaithConnectAPI.syncUser({
                firebaseUID: user.uid,
                email: user.email!,
                displayName: name,
            }).catch(syncError => {
                console.error('Background sync failed:', syncError);
            });

            // Background email (non-blocking)
            FaithConnectAPI.requestVerification(email).catch(emailError => {
                console.error('Background email failed:', emailError);
            });
        } catch (error: any) {
            alert(error.message);
        }
    };

    return (
        <BackgroundGradient>
            <SafeAreaView style={styles.container}>
                {/* Header with Settings and Sign In */}
                <View style={styles.topBar}>
                    <TouchableOpacity style={styles.iconButton}>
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
                            <Text style={styles.title}>Sign Up</Text>
                            <Text style={styles.subtitle}>Create your account to get started</Text>
                        </Animated.View>

                        {/* Form */}
                        <View style={styles.formContainer}>
                            <GlassInput
                                placeholder="Full Name"
                                value={name}
                                onChangeText={setName}
                            />
                            <GlassInput
                                placeholder="Email"
                                value={email}
                                onChangeText={setEmail}
                                autoCapitalize="none"
                                keyboardType="email-address"
                            />
                            <GlassInput
                                placeholder="Password"
                                value={password}
                                onChangeText={setPassword}
                                secureTextEntry
                            />
                            <GlassInput
                                placeholder="Confirm Password"
                                value={confirmPassword}
                                onChangeText={setConfirmPassword}
                                secureTextEntry
                            />

                            <TouchableOpacity onPress={handleSignUp} activeOpacity={0.8} style={styles.signInButton}>
                                <LinearGradient
                                    colors={['#22d3ee', '#3b82f6']}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    style={styles.gradientButton}
                                >
                                    <Text style={styles.buttonText}>Sign Up</Text>
                                </LinearGradient>
                            </TouchableOpacity>
                        </View>

                        {/* Social Login */}
                        <View style={styles.socialContainer}>
                            <Text style={styles.socialText}>or Sign Up with</Text>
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
});
