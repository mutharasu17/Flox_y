import React, { useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../services/firebase/config';
import { VortexMesh } from '../../components/common/VortexMesh';
import { Settings, User, Chrome as GoogleIcon, Apple, Instagram, Twitter as XIcon } from 'lucide-react-native';
import Animated, { FadeIn, SlideInDown } from 'react-native-reanimated';
import { useAuthStore } from '../../stores/authStore';

export default function LoginScreen() {
    // --- AUTH LOGIC (STRICTLY UNTOUCHED) ---
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigation = useNavigation<any>();
    const setIsNewUser = useAuthStore(state => state.setIsNewUser);

    const handleLogin = async () => {
        setIsNewUser(false);
        try {
            await signInWithEmailAndPassword(auth, email, password);
        } catch (error: any) {
            alert(error.message);
        }
    };
    // --- END AUTH LOGIC ---

    return (
        <VortexMesh>
            <SafeAreaView style={styles.container}>
                {/* Minimal Top Header */}
                <View style={styles.topBar}>
                    <TouchableOpacity style={styles.navCircle}>
                        <Settings stroke="#4fd1c5" size={22} />
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.regButton}
                        onPress={() => navigation.navigate('SignUp')}
                    >
                        <User stroke="#4fd1c5" size={16} />
                        <Text style={styles.regButtonText}>JOIN US</Text>
                    </TouchableOpacity>
                </View>

                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.flexOne}
                >
                    <ScrollView
                        contentContainerStyle={styles.centerContent}
                        showsVerticalScrollIndicator={false}
                    >
                        {/* THE FORM - Centered over the Vortex Core */}
                        <Animated.View entering={FadeIn.duration(1200)} style={styles.formCard}>
                            <View style={styles.textCenter}>
                                <Text style={styles.brandTitle}>NEW UNIVERSE</Text>
                                <Text style={styles.tagline}>Crossing the digital threshold.</Text>
                            </View>

                            <View style={styles.formBody}>
                                <View style={styles.glassFrame}>
                                    <TextInput
                                        placeholder="Identity (Email)"
                                        placeholderTextColor="rgba(255,255,255,0.4)"
                                        style={styles.input}
                                        value={email}
                                        onChangeText={setEmail}
                                        autoCapitalize="none"
                                    />
                                </View>

                                <View style={styles.glassFrame}>
                                    <TextInput
                                        placeholder="Access Key"
                                        placeholderTextColor="rgba(255,255,255,0.4)"
                                        style={styles.input}
                                        value={password}
                                        onChangeText={setPassword}
                                        secureTextEntry
                                    />
                                </View>

                                <TouchableOpacity
                                    style={styles.recoveryLink}
                                    onPress={() => navigation.navigate('ForgotPassword')}
                                >
                                    <Text style={styles.recoveryText}>Lost Access?</Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    onPress={handleLogin}
                                    activeOpacity={0.8}
                                    style={styles.launchButton}
                                >
                                    <Text style={styles.launchText}>INITIATE LOGIN</Text>
                                </TouchableOpacity>
                            </View>

                            {/* Circular Social Connectors */}
                            <View style={styles.socialHub}>
                                <TouchableOpacity style={styles.socialGlassNode}>
                                    <GoogleIcon stroke="#4fd1c5" size={22} />
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.socialGlassNode}>
                                    <Apple stroke="#4fd1c5" size={22} fill="#4fd1c5" />
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.socialGlassNode}>
                                    <XIcon stroke="#4fd1c5" size={22} />
                                </TouchableOpacity>
                            </View>
                        </Animated.View>
                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </VortexMesh>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    flexOne: {
        flex: 1,
    },
    topBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 24,
        paddingTop: 10,
        zIndex: 10,
    },
    navCircle: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(79, 209, 197, 0.05)',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'rgba(79, 209, 197, 0.2)',
    },
    regButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(79, 209, 197, 0.05)',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 22,
        borderWidth: 1,
        borderColor: 'rgba(79, 209, 197, 0.2)',
    },
    regButtonText: {
        color: '#4fd1c5',
        marginLeft: 8,
        fontWeight: 'bold',
        fontSize: 12,
        letterSpacing: 1,
    },
    centerContent: {
        flexGrow: 1,
        justifyContent: 'center', // This ensures the form is centered vertically
        paddingHorizontal: 30,
    },
    formCard: {
        backgroundColor: 'rgba(255, 255, 255, 0.02)',
        borderRadius: 40,
        padding: 20,
        width: '100%',
        alignSelf: 'center',
    },
    textCenter: {
        alignItems: 'center',
        marginBottom: 40,
    },
    brandTitle: {
        color: '#4fd1c5',
        fontSize: 32,
        fontWeight: '900',
        letterSpacing: 4,
        textShadowColor: 'rgba(79, 209, 197, 0.6)',
        textShadowRadius: 15,
    },
    tagline: {
        color: '#fff',
        opacity: 0.6,
        fontSize: 14,
        marginTop: 8,
        letterSpacing: 1,
    },
    formBody: {
        gap: 16,
    },
    glassFrame: {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: 15,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        paddingHorizontal: 20,
        paddingVertical: 18,
    },
    input: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '500',
    },
    recoveryLink: {
        alignSelf: 'center',
    },
    recoveryText: {
        color: '#4fd1c5',
        fontSize: 13,
        fontWeight: '600',
        opacity: 0.8,
    },
    launchButton: {
        backgroundColor: '#4fd1c5',
        paddingVertical: 20,
        borderRadius: 30, // Primary pill requirement
        alignItems: 'center',
        marginTop: 10,
        shadowColor: '#4fd1c5',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 10,
    },
    launchText: {
        color: '#050a1a',
        fontWeight: '900',
        fontSize: 16,
        letterSpacing: 2,
    },
    socialHub: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 20,
        marginTop: 50,
    },
    socialGlassNode: {
        width: 54,
        height: 54,
        borderRadius: 27,
        backgroundColor: 'rgba(255, 255, 255, 0.03)',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
});
