import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { GlassInput } from '../../components/common/GlassInput';
import { BackgroundGradient } from '../../components/common/BackgroundGradient';
import { LinearGradient } from 'expo-linear-gradient';
import { FaithConnectAPI } from '../../services/api/faithConnectAPI';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInUp, FadeInDown } from 'react-native-reanimated';
import { useAuthStore } from '../../stores/authStore';

export default function EditProfileScreen() {
    const navigation = useNavigation<any>();
    const route = useRoute<any>();
    const { user } = useAuthStore();
    const [username, setUsername] = useState('');
    const [displayName, setDisplayName] = useState('');
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (user) {
            setEmail(user.email || '');
            setDisplayName(user.displayName || '');
            // Fetch current username from backend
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
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                        <Ionicons name="arrow-back" size={24} color="#fff" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Edit Profile</Text>
                    <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                        <Text style={styles.saveButtonText}>Save</Text>
                    </TouchableOpacity>
                </View>

                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.container}
                >
                    <ScrollView contentContainerStyle={styles.scrollContent}>
                        {/* Profile Form */}
                        <Animated.View entering={FadeInDown.duration(1000).delay(200)} style={styles.formContainer}>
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
