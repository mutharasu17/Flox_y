import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/theme';

export default function EventCard({ event }: { event: any }) {
    return (
        <View style={styles.card}>
            <View style={styles.dateBox}>
                <Text style={styles.day}>{event.date.split('-')[2]}</Text>
                <Text style={styles.month}>JAN</Text>
            </View>
            <View style={styles.info}>
                <Text style={styles.title}>{event.title}</Text>
                <Text style={styles.meta}>{event.time} • {event.location}</Text>
                <View style={styles.tag}>
                    <Text style={styles.tagText}>{event.category}</Text>
                </View>
            </View>
            <TouchableOpacity style={styles.rsvpBtn}>
                <Text style={styles.rsvpText}>RSVP</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    card: { backgroundColor: '#FFF', borderRadius: 16, padding: 16, marginBottom: 16, flexDirection: 'row', alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10, elevation: 2 },
    dateBox: { width: 50, height: 60, backgroundColor: '#F1F5F9', borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
    day: { fontSize: 20, fontWeight: 'bold', color: Colors.primary },
    month: { fontSize: 10, fontWeight: 'bold', color: '#64748B' },
    info: { flex: 1 },
    title: { fontSize: 16, fontWeight: 'bold', color: '#1E293B', marginBottom: 4 },
    meta: { fontSize: 12, color: '#64748B', marginBottom: 8 },
    tag: { alignSelf: 'flex-start', backgroundColor: '#EFF6FF', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
    tagText: { fontSize: 10, color: Colors.primary, fontWeight: 'bold' },
    rsvpBtn: { backgroundColor: Colors.primary, paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20 },
    rsvpText: { color: '#FFF', fontSize: 12, fontWeight: 'bold' },
});
