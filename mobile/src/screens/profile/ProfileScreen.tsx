import React, { useState, useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, SafeAreaView, ScrollView, Alert } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { useAuthStore } from '../../stores/authStore';
import { Ionicons } from '@expo/vector-icons';
import { auth, db } from '../../services/firebase/config';
import { signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { BackgroundGradient } from '../../components/common/BackgroundGradient';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInUp, FadeInDown } from 'react-native-reanimated';

export default function ProfileScreen() {
    const navigation = useNavigation<any>();
    const { user, setUser, setHasUsername } = useAuthStore();
    const [username, setUsername] = useState<string | null>(null);

    // Fetch live username from Firestore when screen is focused
    useFocusEffect(
        useCallback(() => {
            if (user) {
                getDoc(doc(db, 'users', user.uid)).then((snap) => {
                    if (snap.exists()) {
                        setUsername(snap.data().username);
                    }
                }).catch(err => console.log('Profile fetch err', err));
            }
        }, [user])
    );

    const handleLogout = async () => {
        Alert.alert(
            'Logout',
            'Are you sure you want to log out of Floxy?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Logout',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await signOut(auth);
                            // The RootNavigator will automatically pick up the auth change
                            // But we clear store for safety
                            setUser(null);
                            setHasUsername(false);
                        } catch (error: any) {
                            Alert.alert('Error', 'Failed to log out. Please try again.');
                        }
                    }
                }
            ]
        );
    };

    return (
        <BackgroundGradient>
            <SafeAreaView style={styles.container}>
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Profile</Text>
                    <TouchableOpacity style={styles.settingsButton}>
                        <Ionicons name="settings-outline" size={24} color="#fff" />
                    </TouchableOpacity>
                </View>

                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                    {/* Profile Header Card */}
                    <Animated.View entering={FadeInDown.duration(800)} style={styles.profileCard}>
                        <View style={styles.avatarContainer}>
                            <LinearGradient
                                colors={['#22d3ee', '#3b82f6']}
                                style={styles.avatarGradient}
                            >
                                <View style={styles.avatarInner}>
                                    <Ionicons name="person" size={50} color="#fff" />
                                </View>
                            </LinearGradient>
                            <View style={styles.onlineBadge} />
                        </View>

                        <Text style={styles.displayName}>{user?.displayName || 'Floxy User'}</Text>
                        <Text style={styles.usernameText}>@{username || 'no_username'}</Text>

                        <View style={styles.statsRow}>
                            <View style={styles.statItem}>
                                <Text style={styles.statNumber}>0</Text>
                                <Text style={styles.statLabel}>Posts</Text>
                            </View>
                            <View style={styles.statDivider} />
                            <View style={styles.statItem}>
                                <Text style={styles.statNumber}>1.2k</Text>
                                <Text style={styles.statLabel}>Followers</Text>
                            </View>
                            <View style={styles.statDivider} />
                            <View style={styles.statItem}>
                                <Text style={styles.statNumber}>450</Text>
                                <Text style={styles.statLabel}>Following</Text>
                            </View>
                        </View>
                    </Animated.View>

                    {/* Menu Options */}
                    <Animated.View entering={FadeInUp.delay(300).duration(800)} style={styles.menuContainer}>
                        <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('EditProfile')}>
                            <View style={[styles.menuIcon, { backgroundColor: 'rgba(34, 211, 238, 0.1)' }]}>
                                <Ionicons name="person-outline" size={22} color="#22d3ee" />
                            </View>
                            <Text style={styles.menuText}>Edit Profile</Text>
                            <Ionicons name="chevron-forward" size={20} color="rgba(255,255,255,0.3)" />
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('Messages')}>
                            <View style={[styles.menuIcon, { backgroundColor: 'rgba(59, 130, 246, 0.1)' }]}>
                                <Ionicons name="chatbubbles-outline" size={22} color="#3b82f6" />
                            </View>
                            <Text style={styles.menuText}>Messages</Text>
                            <Ionicons name="chevron-forward" size={20} color="rgba(255,255,255,0.3)" />
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.menuItem}>
                            <View style={[styles.menuIcon, { backgroundColor: 'rgba(168, 85, 247, 0.1)' }]}>
                                <Ionicons name="notifications-outline" size={22} color="#a855f7" />
                            </View>
                            <Text style={styles.menuText}>Notifications</Text>
                            <Ionicons name="chevron-forward" size={20} color="rgba(255,255,255,0.3)" />
                        </TouchableOpacity>

                        <View style={styles.menuDivider} />

                        <TouchableOpacity style={styles.menuItem} onPress={handleLogout}>
                            <View style={[styles.menuIcon, { backgroundColor: 'rgba(248, 113, 113, 0.1)' }]}>
                                <Ionicons name="log-out-outline" size={22} color="#f87171" />
                            </View>
                            <Text style={[styles.menuText, { color: '#f87171' }]}>Log Out</Text>
                            <Ionicons name="chevron-forward" size={20} color="rgba(255,255,255,0.3)" />
                        </TouchableOpacity>
                    </Animated.View>

                    <Text style={styles.versionText}>Floxy v1.0.0</Text>
                </ScrollView>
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
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingVertical: 16,
    },
    headerTitle: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    settingsButton: {
        padding: 4,
    },
    scrollContent: {
        paddingHorizontal: 24,
        paddingTop: 20,
        paddingBottom: 40,
    },
    profileCard: {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: 32,
        padding: 24,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        marginBottom: 32,
    },
    avatarContainer: {
        position: 'relative',
        marginBottom: 16,
    },
    avatarGradient: {
        width: 100,
        height: 100,
        borderRadius: 50,
        padding: 3,
    },
    avatarInner: {
        flex: 1,
        backgroundColor: '#0f172a',
        borderRadius: 47,
        justifyContent: 'center',
        alignItems: 'center',
    },
    onlineBadge: {
        position: 'absolute',
        bottom: 5,
        right: 5,
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: '#4ade80',
        borderWidth: 3,
        borderColor: '#1e3a8a',
    },
    displayName: {
        color: '#fff',
        fontSize: 24,
        fontWeight: 'bold',
    },
    usernameText: {
        color: '#22d3ee',
        fontSize: 16,
        marginTop: 4,
        fontWeight: '600',
    },
    statsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 24,
        width: '100%',
        justifyContent: 'space-between',
        paddingHorizontal: 10,
    },
    statItem: {
        alignItems: 'center',
        flex: 1,
    },
    statNumber: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
    },
    statLabel: {
        color: '#94a3b8',
        fontSize: 12,
        marginTop: 4,
    },
    statDivider: {
        width: 1,
        height: 30,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
    },
    menuContainer: {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: 32,
        padding: 12,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
    },
    menuIcon: {
        width: 44,
        height: 44,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
    },
    menuText: {
        flex: 1,
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
        marginLeft: 16,
    },
    menuDivider: {
        height: 1,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        marginHorizontal: 16,
    },
    versionText: {
        color: '#475569',
        textAlign: 'center',
        marginTop: 32,
        fontSize: 12,
        letterSpacing: 1,
    }
});
