import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Colors } from '../theme/theme';
import { useNavigation } from '@react-navigation/native';

export default function UserCard({ user }: { user: any }) {
    const navigation = useNavigation<any>();

    return (
        <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('Chat', { screen: 'ChatScreen', params: { otherUID: user.firebaseUID, userName: user.username || user.displayName } })}
        >
            <View style={styles.avatar}>
                {user.avatarUrl ? (
                    <Image source={{ uri: user.avatarUrl }} style={styles.img} />
                ) : (
                    <Text style={styles.initial}>{(user.username || user.displayName || 'A')[0].toUpperCase()}</Text>
                )}
            </View>
            <View style={styles.info}>
                <Text style={styles.name}>{user.username || user.displayName || 'Anonymous'}</Text>
                <Text style={styles.bio}>{user.email}</Text>
            </View>
            <TouchableOpacity style={styles.followBtn}>
                <Text style={styles.followText}>Follow</Text>
            </TouchableOpacity>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F8FAFC', padding: 12, borderRadius: 16, marginBottom: 12 },
    avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
    img: { width: 50, height: 50, borderRadius: 25 },
    initial: { color: '#FFF', fontWeight: 'bold', fontSize: 18 },
    info: { flex: 1 },
    name: { fontSize: 16, fontWeight: 'bold', color: '#1E293B' },
    bio: { fontSize: 12, color: '#64748B' },
    followBtn: { borderColor: Colors.primary, borderWidth: 1, paddingHorizontal: 15, paddingVertical: 5, borderRadius: 15 },
    followText: { color: Colors.primary, fontSize: 12, fontWeight: 'bold' },
});
