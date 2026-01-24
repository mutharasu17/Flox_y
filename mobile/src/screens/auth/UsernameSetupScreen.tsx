import React, { useState, useEffect, useCallback } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
// @ts-ignore
import debounce from 'lodash/debounce';
import { auth } from '../../services/firebase/config';
import { checkUsernameAvailability, setupUsername } from '../../services/auth/authService';
import { Colors, Spacing } from '../../theme/theme';
import { useAuthStore } from '../../stores/authStore';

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

        // INSTANT NAVIGATION: Tell the app we have a username now
        // This will immediately slide this screen away and show 'Main'
        setHasUsername(true);

        // SILENT BACKGROUND SYNC: Send to server in the background
        setupUsername(username).catch(err => {
            console.error('Background username sync failed:', err);
            // If it critically fails (e.g. username taken), 
            // the API interceptor will eventually force them back here.
            // But for now, we let them into the app for a smooth experience!
        });
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.content}
            >
                <View style={styles.header}>
                    <Text style={styles.title}>Choose Username</Text>
                    <Text style={styles.subtitle}>
                        Create a unique identity. This cannot be changed later.
                    </Text>
                </View>

                <View style={styles.inputContainer}>
                    <Text style={styles.label}>USERNAME</Text>
                    <View style={[
                        styles.inputWrapper,
                        error ? styles.inputError : (isAvailable ? styles.inputSuccess : null)
                    ]}>
                        <TextInput
                            style={styles.input}
                            value={username}
                            onChangeText={handleTextChange}
                            placeholder="username"
                            autoCapitalize="none"
                            autoCorrect={false}
                            editable={!loading}
                        />
                        {isChecking ? (
                            <ActivityIndicator size="small" color={Colors.primary} />
                        ) : isAvailable ? (
                            <Ionicons name="checkmark-circle" size={20} color={Colors.success} />
                        ) : error && username.length > 0 ? (
                            <Ionicons name="close-circle" size={20} color={Colors.error} />
                        ) : null}
                    </View>

                    {error && <Text style={styles.errorText}>{error}</Text>}
                    <Text style={styles.helperText}>
                        Min 3 chars. Letters, numbers, underscore.
                    </Text>
                </View>

                <TouchableOpacity
                    style={[styles.button, (username.length < 3 || !!error) && styles.buttonDisabled]}
                    onPress={handleContinue}
                    disabled={username.length < 3 || !!error}
                >
                    {loading ? (
                        <ActivityIndicator color="#FFF" />
                    ) : (
                        <Text style={styles.buttonText}>Start FaithConnect</Text>
                    )}
                </TouchableOpacity>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.white },
    content: { flex: 1, padding: Spacing.l, justifyContent: 'center' },
    header: { marginBottom: Spacing.xl },
    title: { fontSize: 28, fontWeight: 'bold', color: Colors.primary, marginBottom: Spacing.s },
    subtitle: { fontSize: 16, color: Colors.textLight, lineHeight: 22 },
    inputContainer: { marginBottom: Spacing.xl },
    label: { fontSize: 12, fontWeight: 'bold', color: Colors.textLight, marginBottom: 8, letterSpacing: 1 },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: Colors.border,
        borderRadius: 12,
        paddingHorizontal: Spacing.m,
        height: 56,
        backgroundColor: '#FAFAFA'
    },
    inputSuccess: { borderColor: Colors.success, backgroundColor: '#F0FDF4' },
    inputError: { borderColor: Colors.error, backgroundColor: '#FEF2F2' },
    input: { flex: 1, fontSize: 18, fontWeight: '600', color: Colors.text },
    errorText: { color: Colors.error, fontSize: 13, marginTop: 4 },
    helperText: { color: Colors.textLight, fontSize: 12, marginTop: 8 },
    button: {
        backgroundColor: Colors.primary,
        height: 56,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
    },
    buttonDisabled: { backgroundColor: '#E0E0E0', shadowOpacity: 0 },
    buttonText: { fontSize: 18, fontWeight: 'bold', color: Colors.white },
});
