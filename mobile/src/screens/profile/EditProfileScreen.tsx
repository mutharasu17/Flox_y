import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { GlassInput } from '../../components/common/GlassInput';
import { BackgroundGradient } from '../../components/common/BackgroundGradient';
import { LinearGradient } from 'expo-linear-gradient';
import { FaithConnectAPI } from '../../services/api/faithConnectAPI';
import { Ionicons } from '@expo/vector-icons';
import Animated, { 
    FadeInUp, 
    FadeInDown, 
    useSharedValue, 
    useAnimatedStyle, 
    withTiming, 
    withDelay,
    withSpring,
    withRepeat,
    interpolate,
    Extrapolation,
    Layout
} from 'react-native-reanimated';
import { useAuthStore } from '../../stores/authStore';

export default function EditProfileScreen() {
    const navigation = useNavigation<any>();
    const route = useRoute<any>();
    const { user } = useAuthStore();
    const [username, setUsername] = useState('');
    const [displayName, setDisplayName] = useState('');
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);

    // Animation values for Edit Profile screen
    const formScale = useSharedValue(0.8);
    const formOpacity = useSharedValue(0);
    const headerSlide = useSharedValue(-50);
    const buttonScale = useSharedValue(0.9);
    const auroraFlow = useSharedValue(0);
    const glowPulse = useSharedValue(0.5);

    useEffect(() => {
        // Aurora-themed entrance animation
        headerSlide.value = withDelay(100, withSpring(0, { damping: 15 }));
        formScale.value = withDelay(200, withSpring(1, { damping: 12 }));
        formOpacity.value = withDelay(300, withTiming(1, { duration: 800 }));
        buttonScale.value = withDelay(400, withSpring(1, { damping: 10 }));
        
        // Aurora flow effect
        auroraFlow.value = withRepeat(
            withTiming(1, { duration: 3000 }),
            -1,
            false
        );
        
        // Glow pulse
        glowPulse.value = withRepeat(
            withTiming(1, { duration: 2000 }),
            -1,
            true
        );
        
        if (user) {
            setEmail(user.email || '');
            setDisplayName(user.displayName || '');
            fetchUserProfile();
        }
    }, [user]);

    const fetchUserProfile = async () => {
        try {
            const response = await FaithConnectAPI.getUserProfile(user.uid);
            if (response.data.success) {
                const userProfile = response.data.user;
                setUsername(userProfile.username || '');
                setDisplayName(userProfile.displayName || '');
                setEmail(userProfile.email || '');
            }
        } catch (error) {
            console.error('Failed to fetch user profile:', error);
        }
    };

    // Animation styles
    const headerStyle = useAnimatedStyle(() => ({
        transform: [{ translateY: headerSlide.value }],
        opacity: interpolate(headerSlide.value, [-50, 0], [0, 1], Extrapolation.CLAMP),
        shadowColor: '#4fd1c5',
        shadowOpacity: glowPulse.value * 0.3,
        shadowRadius: 15,
    }));

    const formStyle = useAnimatedStyle(() => ({
        transform: [{ scale: formScale.value }],
        opacity: formOpacity.value,
        backgroundColor: `rgba(79, 209, 197, ${glowPulse.value * 0.05})`,
        borderColor: `rgba(79, 209, 197, ${glowPulse.value * 0.3})`,
        shadowColor: '#4fd1c5',
        shadowOpacity: glowPulse.value * 0.2,
        shadowRadius: 20,
    }));

    const buttonStyle = useAnimatedStyle(() => ({
        transform: [{ scale: buttonScale.value }],
        backgroundColor: `rgba(79, 209, 197, ${glowPulse.value * 0.3})`,
        shadowColor: '#4fd1c5',
        shadowOpacity: glowPulse.value * 0.5,
        shadowRadius: 10,
    }));

    const handleSave = async () => {
        if (!username.trim()) {
            Alert.alert('Error', 'Username is required');
            return;
        }

        if (username.length < 3) {
            Alert.alert('Error', 'Username must be at least 3 characters');
            return;
        }

        // Optimistic UI Update - Show success immediately
        Alert.alert('Success', 'Profile updated!', [{ text: 'OK', onPress: () => navigation.goBack() }]);

        // Background update (non-blocking)
        FaithConnectAPI.setupUsername({
            firebaseUID: user.uid,
            username: username.trim(),
            email: email,
            displayName: displayName.trim()
        }).catch(error => {
            console.error('Background update failed:', error);
            // Optional: Show error if background update fails
        });
    };

    return (
        <BackgroundGradient>
            <SafeAreaView style={styles.container}>
                {/* Animated Header */}
                <Animated.View style={[styles.header, headerStyle]}>
                    <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                        <Ionicons name="arrow-back" size={24} color="#fff" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Edit Profile</Text>
                    <Animated.View style={[styles.saveButton, buttonStyle]}>
                        <TouchableOpacity onPress={handleSave}>
                            <Text style={styles.saveButtonText}>Save</Text>
                        </TouchableOpacity>
                    </Animated.View>
                </Animated.View>

                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.container}
                >
                    <ScrollView contentContainerStyle={styles.scrollContent}>
                        {/* Animated Profile Form */}
                        <Animated.View style={[styles.formContainer, formStyle]}>
                            <Text style={styles.sectionTitle}>Profile Information</Text>

                            {/* Username */}
                            <View style={styles.inputContainer}>
                                <Text style={styles.label}>Username *</Text>
                                <GlassInput
                                    placeholder="Enter username"
                                    value={username}
                                    onChangeText={setUsername}
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                />
                            </View>

                            {/* Display Name */}
                            <View style={styles.inputContainer}>
                                <Text style={styles.label}>Display Name</Text>
                                <GlassInput
                                    placeholder="Enter display name"
                                    value={displayName}
                                    onChangeText={setDisplayName}
                                    autoCapitalize="words"
                                />
                            </View>

                            {/* Email (Read-only) */}
                            <View style={styles.inputContainer}>
                                <Text style={styles.label}>Email</Text>
                                <GlassInput
                                    value={email}
                                    editable={false}
                                    style={styles.disabledInput}
                                />
                            </View>

                            {/* Note */}
                            <Text style={styles.note}>
                                Username must be unique and at least 3 characters long.
                            </Text>
                        </Animated.View>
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
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 10,
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
    },
    saveButton: {
        paddingHorizontal: 20,
        paddingVertical: 8,
        backgroundColor: 'rgba(34, 211, 238, 0.2)',
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#22d3ee',
    },
    saveButtonText: {
        color: '#22d3ee',
        fontWeight: '600',
    },
    scrollContent: {
        flexGrow: 1,
        padding: 20,
    },
    formContainer: {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: 20,
        padding: 20,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 20,
        textAlign: 'center',
    },
    inputContainer: {
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        color: '#fff',
        marginBottom: 8,
        fontWeight: '500',
    },
    disabledInput: {
        opacity: 0.6,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
    },
    note: {
        fontSize: 12,
        color: 'rgba(255, 255, 255, 0.6)',
        textAlign: 'center',
        marginTop: 10,
        fontStyle: 'italic',
    },
});
