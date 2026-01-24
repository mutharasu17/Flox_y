import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Colors, Spacing } from '../../theme/theme';
import { Ionicons } from '@expo/vector-icons';

const MOCK_SERMONS = [
    { id: '1', title: 'Finding Peace in Chaos', speaker: 'Pastor John', date: '2025-01-20', duration: '45m' },
    { id: '2', title: 'The Power of Faith', speaker: 'Pastor Sarah', date: '2025-01-15', duration: '38m' },
];

export default function SermonsLibraryScreen() {
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

    const renderItem = ({ item }) => (
        <View style={viewMode === 'grid' ? styles.gridItem : styles.listItem}>
            <View style={styles.thumbnailPlaceholder}>
                <Ionicons name="play-circle" size={40} color={Colors.white} />
            </View>
            <View style={styles.info}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.subtitle}>{item.speaker}</Text>
                <Text style={styles.meta}>{item.date} • {item.duration}</Text>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Sermons</Text>
                <TouchableOpacity onPress={() => setViewMode(m => m === 'grid' ? 'list' : 'grid')}>
                    <Ionicons name={viewMode === 'grid' ? 'list' : 'grid'} size={24} color={Colors.primary} />
                </TouchableOpacity>
            </View>

            <FlatList
                data={MOCK_SERMONS}
                renderItem={renderItem}
                key={viewMode} // Force re-render on mode change
                numColumns={viewMode === 'grid' ? 2 : 1}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.list}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.white, paddingTop: Spacing.xl },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: Spacing.m,
        paddingBottom: Spacing.m,
        alignItems: 'center',
    },
    headerTitle: { fontSize: 24, fontWeight: 'bold', color: Colors.primary },
    list: { padding: Spacing.s },
    gridItem: {
        flex: 1,
        margin: Spacing.s,
        backgroundColor: Colors.background,
        borderRadius: 8,
        overflow: 'hidden',
    },
    listItem: {
        flexDirection: 'row',
        margin: Spacing.s,
        backgroundColor: Colors.background,
        borderRadius: 8,
        overflow: 'hidden',
    },
    thumbnailPlaceholder: {
        height: 100,
        width: '100%', // For grid
        backgroundColor: Colors.secondary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    info: { padding: Spacing.s },
    title: { fontWeight: 'bold', fontSize: 16 },
    subtitle: { color: Colors.textLight, marginTop: 4 },
    meta: { fontSize: 12, color: Colors.textLight, marginTop: 4 },
});
