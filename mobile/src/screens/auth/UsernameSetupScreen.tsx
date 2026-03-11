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
    TextInput,
    Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
// @ts-ignore
import debounce from 'lodash/debounce';
import { auth } from '../../services/firebase/config';
import { checkUsernameAvailability, setupUsername } from '../../services/auth/authService';
import { useAuthStore } from '../../stores/authStore';
import { VortexMesh } from '../../components/common/VortexMesh';
import Animated, {
    FadeIn,
    FadeInDown,
    Layout,
    useSharedValue,
    useAnimatedStyle,
    withRepeat,
    withSequence,
    withTiming
} from 'react-native-reanimated';

export default function UsernameSetupScreen() {
    const navigation = useNavigation<any>();
    const { setHasUsername } = useAuthStore();
    const [username, setUsername] = useState('');
    const [isChecking, setIsChecking] = useState(false);
    const [isAvailable, setIsAvailable] = useState<boolean | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    // Pulse animation for the "Identity" label when checking
    const labelOpacity = useSharedValue(1);

    useEffect(() => {
        if (isChecking) {
            labelOpacity.value = withRepeat(
                withSequence(
                    withTiming(0.4, { duration: 500 }),
                    withTiming(1, { duration: 500 })
                ),
                -1,
                true
            );
        } else {
            labelOpacity.value = withTiming(1);
        }
    }, [isChecking]);

    const animatedLabelStyle = useAnimatedStyle(() => ({
        opacity: labelOpacity.value,
        color: isChecking ? '#4fd1c5' : '#4fd1c5',
    }));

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
        if (val.length < 3) return 'Identity too short (min 3)';
        if (val.length > 20) return 'Identity too long (max 20)';
        if (!/^[a-z0-9_]+$/.test(val)) return 'Only lowercase, numbers, and underscores';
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
                if (!available) setError('Identity already claimed');
            } catch (e) {
                console.error(e);
            } finally {
                setIsChecking(false);
            }
        }, 250), // Sped up to 250ms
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
            await setupUsername(username);
            setHasUsername(true);
        } catch (err) {
            console.error('Username setup failed:', err);
            Alert.alert('System Error', 'Failed to link identity to the core. Try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <VortexMesh>
            <View style={StyleSheet.absoluteFill}>
                <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(5, 10, 26, 0.5)' }]} />
            </View>
            <SafeAreaView style={styles.container}>
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.flexOne}
                >
                    <ScrollView
                        contentContainerStyle={styles.centerContent}
                        showsVerticalScrollIndicator={false}
                    >
                        <Animated.View
                            entering={FadeIn.duration(1200)}
                            style={styles.formCard}
                        >
                            <Animated.View
                                entering={FadeInDown.delay(200).duration(800).springify()}
                                style={styles.textCenter}
                            >
                                <Text style={styles.brandTitle}>NEW UNIVERSE</Text>
                                <Text style={styles.tagline}>Establishing your unique frequency.</Text>
                            </Animated.View>

                            <View style={styles.formBody}>
                                <Animated.View
                                    entering={FadeInDown.delay(400).duration(800).springify()}
                                    style={styles.inputLabelContainer}
                                >
                                    <Animated.Text style={[styles.label, animatedLabelStyle]}>
                                        {isChecking ? 'SYNCING IDENTITY...' : 'CHOOSE IDENTITY'}
                                    </Animated.Text>
                                    {isChecking && <ActivityIndicator size="small" color="#4fd1c5" style={styles.loader} />}
                                </Animated.View>

                                <Animated.View
                                    entering={FadeInDown.delay(600).duration(800).springify()}
                                    style={styles.glassFrame}
                                >
                                    <TextInput
                                        placeholder="unique_handle"
                                        placeholderTextColor="rgba(255,255,255,0.4)"
                                        style={styles.input}
                                        value={username}
                                        onChangeText={handleTextChange}
                                        autoCapitalize="none"
                                        autoCorrect={false}
                                        editable={!loading}
                                    />
                                </Animated.View>

                                {(isAvailable === true && !error) || error ? (
                                    <Animated.View
                                        layout={Layout.springify()}
                                        entering={FadeIn.duration(400)}
                                        style={styles.statusContainer}
                                    >
                                        {isAvailable === true && !error ? (
                                            <>
                                                <Ionicons name="checkmark-circle" size={16} color="#4ade80" />
                                                <Text style={styles.successText}>Frequency available</Text>
                                            </>
                                        ) : (
                                            <>
                                                <Ionicons name="close-circle" size={16} color="#f87171" />
                                                <Text style={styles.errorText}>{error}</Text>
                                            </>
                                        )}
                                    </Animated.View>
                                ) : null}

                                <Animated.View
                                    entering={FadeInDown.delay(800).duration(800).springify()}
                                >
                                    <TouchableOpacity
                                        onPress={handleContinue}
                                        activeOpacity={0.8}
                                        style={[styles.launchButton, (username.length < 3 || !!error || loading) && styles.buttonDisabled]}
                                        disabled={username.length < 3 || !!error || loading}
                                    >
                                        {loading ? (
                                            <ActivityIndicator color="#050a1a" />
                                        ) : (
                                            <Text style={styles.launchText}>INITIATE FLOXY</Text>
                                        )}
                                    </TouchableOpacity>

                                    <Text style={styles.helperText}>
                                        Min 3 characters. This identity is permanent within the universe.
                                    </Text>
                                </Animated.View>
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
    centerContent: {
        flexGrow: 1,
        justifyContent: 'center',
        paddingHorizontal: 30,
    },
    formCard: {
        backgroundColor: 'rgba(5, 10, 26, 0.85)',
        borderRadius: 40,
        padding: 24,
        width: '100%',
        alignSelf: 'center',
        borderWidth: 1,
        borderColor: 'rgba(79, 209, 197, 0.2)',
        shadowColor: '#4fd1c5',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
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
        opacity: 0.9,
        fontSize: 14,
        marginTop: 8,
        letterSpacing: 1,
        textAlign: 'center',
    },
    formBody: {
        gap: 16,
    },
    inputLabelContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: -8,
        paddingLeft: 4,
    },
    label: {
        fontSize: 12,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    loader: {
        marginLeft: 8,
    },
    glassFrame: {
        backgroundColor: 'rgba(255, 255, 255, 0.08)',
        borderRadius: 15,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.15)',
        paddingHorizontal: 20,
        paddingVertical: 18,
    },
    input: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    statusContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: -8,
        marginBottom: 0,
        paddingLeft: 4,
        minHeight: 20,
    },
    successText: {
        color: '#4ade80',
        fontSize: 13,
        marginLeft: 6,
        fontWeight: '600',
    },
    errorText: {
        color: '#f87171',
        fontSize: 13,
        marginLeft: 6,
        fontWeight: '600',
    },
    helperText: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: 12,
        textAlign: 'center',
        marginTop: 14,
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
    buttonDisabled: {
        opacity: 0.5,
    },
});
