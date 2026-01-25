import React, { useState, useEffect, useCallback } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
// @ts-ignore
import debounce from 'lodash/debounce';
import { auth } from '../../services/firebase/config';
import { checkUsernameAvailability, setupUsername } from '../../services/auth/authService';
import { useAuthStore } from '../../stores/authStore';
import { BackgroundGradient } from '../../components/common/BackgroundGradient';
import { GlassInput } from '../../components/common/GlassInput';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInUp } from 'react-native-reanimated';

export default function UsernameSetupScreen() {
    const navigation = useNavigation<any>();
    const { setHasUsername } = useAuthStore();
    const [username, setUsername] = useState('');
    const [isChecking, setIsChecking] = useState(false);
    const [isAvailable, setIsAvailable] = useState<boolean | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    // Suggest username on mount
    useEffect(() => {
        const user = auth.currentUser;
        if (user && !username) {
            const base = user.displayName?.split(' ')[0] || user.email?.split('@')[0] || '';
            const sanitized = base.replace(/[^a-zA-Z0-9_]/g, '').toLowerCase();
            if (sanitized.length >= 3) {
                setUsername(sanitized);
                checkAvailability(sanitized);
            }
        }
    }, []);

    const validate = (val: string) => {
        if (val.length < 3) return 'Username too short (min 3)';
        if (val.length > 20) return 'Username too long (max 20)';
        if (!/^[a-z0-9_]+$/.test(val)) return 'Only lowercase letters, numbers, and underscores';
        return null;
    };

    // Debounced Check
    const checkAvailability = useCallback(
        debounce(async (val: string) => {
            if (!val) {
                setIsAvailable(null);
                return;
            }
            const validationError = validate(val);
            if (validationError) {
                setError(validationError);
                setIsAvailable(false);
                setIsChecking(false);
                return;
            }

            setIsChecking(true);
            setError(null);
            try {
                const available = await checkUsernameAvailability(val);
                setIsAvailable(available);
                if (!available) setError('Username is taken');
            } catch (e) {
                console.error(e);
            } finally {
                setIsChecking(false);
            }
        }, 400),
        []
    );

    const handleTextChange = (text: string) => {
        const normalized = text.toLowerCase();
        setUsername(normalized);
        setIsAvailable(null);
        setError(null);
        checkAvailability(normalized);
    };

    const handleContinue = async () => {
        if (!isAvailable || error) return;
        setLoading(true);
        try {
            // SILENT BACKGROUND SYNC: Send to server
            await setupUsername(username);
            setHasUsername(true);
        } catch (err) {
            console.error('Username setup failed:', err);
            Alert.alert('Error', 'Failed to save username. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <BackgroundGradient>
            <SafeAreaView style={styles.container}>
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.container}
                >
                    <ScrollView contentContainerStyle={styles.scrollContent} style={styles.container}>
                        <Animated.View entering={FadeInUp.duration(1000)} style={styles.header}>
                            <Text style={styles.title}>Choose Username</Text>
                            <Text style={styles.subtitle}>
                                Create a unique identity. This cannot be changed later.
                            </Text>
                        </Animated.View>

                        <View style={styles.form}>
                            <View style={styles.inputLabelContainer}>
                                <Text style={styles.label}>USERNAME</Text>
                                {isChecking && <ActivityIndicator size="small" color="#22d3ee" style={styles.loader} />}
                            </View>

                            <GlassInput
                                placeholder="username"
                                value={username}
                                onChangeText={handleTextChange}
                                autoCapitalize="none"
                                autoCorrect={false}
                                editable={!loading}
                            />

                            {isAvailable === true && !error && (
                                <View style={styles.statusContainer}>
                                    <Ionicons name="checkmark-circle" size={16} color="#4ade80" />
                                    <Text style={styles.successText}>Username is available</Text>
                                </View>
                            )}

                            {error && (
                                <View style={styles.statusContainer}>
                                    <Ionicons name="close-circle" size={16} color="#f87171" />
                                    <Text style={styles.errorText}>{error}</Text>
                                </View>
                            )}

                            <Text style={styles.helperText}>
                                Min 3 characters. Only lowercase, numbers, and underscores.
                            </Text>

                            <TouchableOpacity
                                onPress={handleContinue}
                                activeOpacity={0.8}
                                style={[styles.submitButton, (username.length < 3 || !!error || loading) && styles.buttonDisabled]}
                                disabled={username.length < 3 || !!error || loading}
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
                                        <Text style={styles.buttonText}>Start Floxy</Text>
                                    )}
                                </LinearGradient>
                            </TouchableOpacity>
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
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 32,
        paddingTop: 100,
    },
    header: {
        marginBottom: 48,
    },
    title: {
        color: '#fff',
        fontSize: 36,
        fontWeight: 'bold',
    },
    subtitle: {
        color: '#94a3b8',
        fontSize: 18,
        marginTop: 12,
        lineHeight: 28,
    },
    form: {
        width: '100%',
    },
    inputLabelContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    label: {
        color: '#94a3b8',
        fontSize: 12,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    loader: {
        marginLeft: 8,
    },
    statusContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: -8,
        marginBottom: 16,
    },
    successText: {
        color: '#4ade80',
        fontSize: 14,
        marginLeft: 6,
    },
    errorText: {
        color: '#f87171',
        fontSize: 14,
        marginLeft: 6,
    },
    helperText: {
        color: '#64748b',
        fontSize: 12,
        marginBottom: 32,
    },
    submitButton: {
        marginTop: 8,
    },
    gradientButton: {
        padding: 20,
        borderRadius: 16,
        alignItems: 'center',
        shadowColor: '#22d3ee',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 10,
        elevation: 10,
        height: 64,
        justifyContent: 'center',
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 18,
    },
    buttonDisabled: {
        opacity: 0.5,
    }
});
