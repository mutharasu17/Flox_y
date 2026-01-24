import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { Colors } from '../theme/theme';
import EventCard from '../components/EventCard';

const MOCK_EVENTS = [
    { id: '1', title: 'Sunday Worship', date: '2026-01-25', time: '10:00 AM', location: 'Main Sanctuary', category: 'Service' },
    { id: '2', title: 'Youth Night', date: '2026-01-28', time: '7:00 PM', location: 'Hall B', category: 'Youth' },
];

export default function EventsScreen() {
    const [selectedDate, setSelectedDate] = useState('');

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Events Calendar</Text>
            </View>

            <Calendar
                theme={{
                    selectedDayBackgroundColor: Colors.primary,
                    todayTextColor: Colors.primary,
                    arrowColor: Colors.primary,
                    dotColor: Colors.primary,
                }}
                onDayPress={(day) => setSelectedDate(day.dateString)}
                markedDates={{
                    [selectedDate]: { selected: true },
                    '2026-01-25': { marked: true },
                    '2026-01-28': { marked: true },
                }}
            />

            <View style={styles.listSection}>
                <Text style={styles.sectionLabel}>Upcoming Events</Text>
                <FlatList
                    data={MOCK_EVENTS}
                    renderItem={({ item }) => <EventCard event={item} />}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={{ paddingBottom: 100 }}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F8FAFC' },
    header: { padding: 20, paddingTop: 60, backgroundColor: '#FFF' },
    headerTitle: { fontSize: 24, fontWeight: '800', color: Colors.primary },
    listSection: { flex: 1, padding: 20 },
    sectionLabel: { fontSize: 18, fontWeight: '700', marginBottom: 15, color: '#1E293B' },
});
