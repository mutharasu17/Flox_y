import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { Colors, Spacing } from '../../theme/theme';
import { useAuthStore } from '../../stores/authStore';
import { Ionicons } from '@expo/vector-icons';
import { db } from '../../services/firebase/config';
import { doc, getDoc } from 'firebase/firestore';

export default function ProfileScreen() {
    const navigation = useNavigation<any>();
    const { user, signOut } = useAuthStore();
    const [username, setUsername] = useState<string | null>(null);

    // Optimistically fetch username for display on focus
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

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.avatarPlaceholder}>
                    <Ionicons name="person" size={40} color={Colors.white} />
                </View>
                <Text style={styles.name}>{user?.displayName || 'User Name'}</Text>

                {username ? (
                    <Text style={styles.username}>@{username}</Text>
                ) : (
                    <TouchableOpacity
                        style={styles.setUsernameButton}
                        onPress={() => navigation.navigate('UsernameSetup')}
                    >
                        <Text style={styles.setUsernameText}>Set Username</Text>
                    </TouchableOpacity>
                )}

                <Text style={styles.email}>{user?.email || 'user@example.com'}</Text>
            </View>

            <View style={styles.menu}>
                <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('Messages')}>
                    <Ionicons name="chatbubbles-outline" size={24} color={Colors.primary} />
                    <Text style={styles.menuText}>Messages</Text>
                    <Ionicons name="chevron-forward" size={24} color={Colors.textLight} />
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuItem}>
                    <Ionicons name="settings-outline" size={24} color={Colors.primary} />
                    <Text style={styles.menuText}>Settings</Text>
                    <Ionicons name="chevron-forward" size={24} color={Colors.textLight} />
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuItem} onPress={signOut}>
                    <Ionicons name="log-out-outline" size={24} color={Colors.error} />
                    <Text style={[styles.menuText, { color: Colors.error }]}>Log Out</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.white, paddingTop: Spacing.xl },
    header: { alignItems: 'center', padding: Spacing.l, borderBottomWidth: 1, borderBottomColor: Colors.border },
    avatarPlaceholder: { width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.secondary, justifyContent: 'center', alignItems: 'center', marginBottom: Spacing.m },
    name: { fontSize: 20, fontWeight: 'bold', color: Colors.primary },
    username: { fontSize: 16, color: Colors.textLight, marginTop: 4, marginBottom: 8, fontWeight: '600' },
    email: { color: Colors.textLight },
    setUsernameButton: { marginTop: 8, marginBottom: 8, backgroundColor: Colors.secondary, paddingHorizontal: 16, paddingVertical: 6, borderRadius: 20 },
    setUsernameText: { color: '#FFF', fontWeight: 'bold', fontSize: 12 },
    menu: { padding: Spacing.m },
    menuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: Spacing.m, borderBottomWidth: 1, borderBottomColor: Colors.background },
    menuText: { flex: 1, marginLeft: Spacing.m, fontSize: 16 },
});
