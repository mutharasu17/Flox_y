import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator, TextInput } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Chrome as GoogleIcon, Apple, Instagram, Twitter as XIcon, Settings, User } from 'lucide-react-native';
import { VortexMesh } from '../../components/common/VortexMesh';
import { LinearGradient } from 'expo-linear-gradient';
import { FaithConnectAPI } from '../../services/api/faithConnectAPI';
import Animated, { FadeIn, useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing } from 'react-native-reanimated';

export default function ResetPasswordScreen() {
    const navigation = useNavigation<any>();
    const route = useRoute<any>();
    const { token } = route.params || {};
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [serverStatus, setServerStatus] = useState<'checking' | 'online' | 'offline'>('checking');

    useEffect(() => {
        if (!token) {
            Alert.alert('Error', 'Invalid reset link. Token is missing.', [
                { text: 'OK', onPress: () => navigation.navigate('Login') }
            ]);
        }

        // Check Server Health
        const checkHealth = async () => {
            try {
                const res = await fetch('http://192.168.0.127:5001/health');
                if (res.ok) setServerStatus('online');
                else setServerStatus('offline');
            } catch (e) {
                setServerStatus('offline');
            }
        };
        checkHealth();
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
        <VortexMesh>
            <SafeAreaView style={styles.container}>
                {/* Minimal Top Header */}
                <View style={styles.topBar}>
                    <TouchableOpacity style={styles.navCircle} onPress={() => navigation.navigate('Login')}>
                        <Settings stroke="#4fd1c5" size={22} />
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.regButton}
                        onPress={() => navigation.navigate('Login')}
                    >
                        <User stroke="#4fd1c5" size={16} />
                        <Text style={styles.regButtonText}>SIGN IN</Text>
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
                        <Animated.View entering={FadeIn.duration(1200)} style={styles.formCard}>
                            <View style={styles.textCenter}>
                                <Text style={styles.brandTitle}>NEW UNIVERSE</Text>
                                <View style={styles.statusRow}>
                                    <View style={[styles.statusDot, { backgroundColor: serverStatus === 'online' ? '#4ade80' : serverStatus === 'offline' ? '#f87171' : '#94a3b8' }]} />
                                    <Text style={styles.tagline}>
                                        {serverStatus === 'online' ? 'Connected to Universe' : serverStatus === 'offline' ? 'Universe Unreachable' : 'Scanning...'}
                                    </Text>
                                </View>
                            </View>

                            <View style={styles.formBody}>
                                <View style={styles.glassFrame}>
                                    <TextInput
                                        placeholder="New Access Key"
                                        placeholderTextColor="rgba(255,255,255,0.4)"
                                        style={styles.input}
                                        value={newPassword}
                                        onChangeText={setNewPassword}
                                        secureTextEntry
                                        autoCapitalize="none"
                                    />
                                </View>

                                <View style={styles.glassFrame}>
                                    <TextInput
                                        placeholder="Confirm Access Key"
                                        placeholderTextColor="rgba(255,255,255,0.4)"
                                        style={styles.input}
                                        value={confirmPassword}
                                        onChangeText={setConfirmPassword}
                                        secureTextEntry
                                        autoCapitalize="none"
                                    />
                                </View>

                                <TouchableOpacity
                                    onPress={handleReset}
                                    activeOpacity={0.8}
                                    style={[styles.launchButton, loading && styles.buttonDisabled]}
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <ActivityIndicator color="#050a1a" />
                                    ) : (
                                        <Text style={styles.launchText}>UPDATE PASSWORD</Text>
                                    )}
                                </TouchableOpacity>
                            </View>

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
        justifyContent: 'center',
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
        fontSize: 12,
        letterSpacing: 1,
    },
    statusRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 12,
        gap: 8,
    },
    statusDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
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
    launchButton: {
        backgroundColor: '#4fd1c5',
        paddingVertical: 20,
        borderRadius: 30,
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
    buttonDisabled: {
        opacity: 0.6,
    }
});
