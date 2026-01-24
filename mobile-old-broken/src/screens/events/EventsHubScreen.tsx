import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { Colors, Spacing } from '../../theme/theme';
import { Ionicons } from '@expo/vector-icons';

const MOCK_EVENTS = [
    { id: '1', title: 'Sunday Worship', date: 'Sunday, 10:00 AM', location: 'Main Hall' },
    { id: '2', title: 'Youth Group', date: 'Wednesday, 7:00 PM', location: 'Youth Center' },
];

export default function EventsHubScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.headerTitle}>Events</Text>
            <FlatList
                data={MOCK_EVENTS}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <View style={styles.dateBadge}>
                            <Text style={styles.dateText}>JAN</Text>
                            <Text style={styles.dayText}>25</Text>
                        </View>
                        <View style={styles.info}>
                            <Text style={styles.title}>{item.title}</Text>
                            <Text style={styles.detail}><Ionicons name="time-outline" /> {item.date}</Text>
                            <Text style={styles.detail}><Ionicons name="location-outline" /> {item.location}</Text>
                        </View>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.white, paddingTop: Spacing.xl, paddingHorizontal: Spacing.m },
    headerTitle: { fontSize: 24, fontWeight: 'bold', color: Colors.primary, marginBottom: Spacing.m },
    card: {
        flexDirection: 'row',
        backgroundColor: Colors.background,
        borderRadius: 12,
        padding: Spacing.m,
        marginBottom: Spacing.m,
    },
    dateBadge: {
        backgroundColor: Colors.primary,
        borderRadius: 8,
        padding: Spacing.s,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: Spacing.m,
        width: 60,
    },
    dateText: { color: Colors.white, fontSize: 12, fontWeight: 'bold' },
    dayText: { color: Colors.white, fontSize: 20, fontWeight: 'bold' },
    info: { flex: 1, justifyContent: 'center' },
    title: { fontSize: 18, fontWeight: 'bold', marginBottom: Spacing.s },
    detail: { color: Colors.textLight, fontSize: 14, marginBottom: 2 },
});
