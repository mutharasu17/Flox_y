import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
// import { useSermonsStore } from '../store/useSermonsStore'; // Assuming a store exists or we fetch locally
import { Colors } from '../theme/theme'; // Assuming Colors exist from previous steps

// Placeholder data if no store yet
const MOCK_SERMONS = [
    { id: '1', title: 'Faith Move Mountains', preacher: 'Pastor John', date: '2024-03-10' },
    { id: '2', title: 'Grace Abounds', preacher: 'Pastor Sarah', date: '2024-03-03' },
];

export default function SermonsScreen() {
    const [loading, setLoading] = useState(false);
    const sermons = MOCK_SERMONS;

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color={Colors?.primary || '#000'} />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Latest Sermons</Text>
            <FlatList
                data={sermons}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Text style={styles.title}>{item.title}</Text>
                        <Text style={styles.subtitle}>{item.preacher} • {item.date}</Text>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 16,
        paddingTop: 60,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    header: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#333',
    },
    card: {
        padding: 16,
        backgroundColor: '#f9f9f9',
        borderRadius: 12,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#eee',
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 4,
    },
    subtitle: {
        color: '#666',
        fontSize: 14,
    },
});
