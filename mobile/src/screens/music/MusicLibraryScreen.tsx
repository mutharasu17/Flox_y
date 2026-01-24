import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Colors, Spacing } from '../../theme/theme';
import { Ionicons } from '@expo/vector-icons';
import { usePlayerStore } from '../../stores/playerStore';

const MOCK_TRACKS = [
    { id: '1', title: 'Amazing Grace', artist: 'Worship Team', duration: '4:30' },
    { id: '2', title: 'Ocean', artist: 'Hillsong', duration: '5:00' },
];

export default function MusicLibraryScreen() {
    const { currentTrack, isPlaying, togglePlay, setTrack } = usePlayerStore();

    return (
        <View style={styles.container}>
            <Text style={styles.headerTitle}>Music</Text>

            <FlatList
                data={MOCK_TRACKS}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <TouchableOpacity style={styles.trackItem} onPress={() => setTrack(item)}>
                        <Ionicons name="musical-note" size={24} color={Colors.secondary} style={styles.icon} />
                        <View style={styles.info}>
                            <Text style={styles.title}>{item.title}</Text>
                            <Text style={styles.artist}>{item.artist}</Text>
                        </View>
                        <Text style={styles.duration}>{item.duration}</Text>
                    </TouchableOpacity>
                )}
            />

            {/* Mini Player */}
            {currentTrack && (
                <View style={styles.miniPlayer}>
                    <Text style={styles.miniPlayerText}>{currentTrack.title} - {currentTrack.artist}</Text>
                    <TouchableOpacity onPress={togglePlay}>
                        <Ionicons name={isPlaying ? "pause" : "play"} size={32} color={Colors.white} />
                    </TouchableOpacity>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.white, paddingTop: Spacing.xl },
    headerTitle: { fontSize: 24, fontWeight: 'bold', color: Colors.primary, marginLeft: Spacing.m, marginBottom: Spacing.m },
    trackItem: { flexDirection: 'row', alignItems: 'center', padding: Spacing.m, borderBottomWidth: 1, borderBottomColor: Colors.border },
    icon: { marginRight: Spacing.m },
    info: { flex: 1 },
    title: { fontSize: 16, fontWeight: 'bold' },
    artist: { color: Colors.textLight },
    duration: { color: Colors.textLight },
    miniPlayer: {
        padding: Spacing.m,
        backgroundColor: Colors.primary,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    miniPlayerText: { color: Colors.white, fontWeight: 'bold' },
});
