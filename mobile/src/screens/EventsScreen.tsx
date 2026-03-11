import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { Colors } from '../theme/theme';
import EventCard from '../components/EventCard';

const MOCK_EVENTS = [
    { id: '1', title: 'Sunday Worship', date: '2026-01-25', time: '10:00 AM', location: 'Main Sanctuary', category: 'Service' },
    { id: '2', title: 'Youth Night', date: '2026-01-28', time: '7:00 PM', location: 'Hall B', category: 'Youth' },
];

import { BackgroundGradient } from '../components/common/BackgroundGradient';
import { TabScreenWrapper } from '../components/common/TabScreenWrapper';

export default function EventsScreen() {
    const [selectedDate, setSelectedDate] = useState('');

    return (
        <BackgroundGradient>
            <TabScreenWrapper>
                <View style={styles.container}>
                    <View style={styles.header}>
                        <Text style={styles.headerTitle}>Events Calendar</Text>
                    </View>

                    <Calendar
                        theme={{
                            backgroundColor: 'transparent',
                            calendarBackground: 'transparent',
                            textSectionTitleColor: '#94a3b8',
                            selectedDayBackgroundColor: '#22d3ee',
                            selectedDayTextColor: '#0f172a',
                            todayTextColor: '#22d3ee',
                            dayTextColor: '#fff',
                            textDisabledColor: 'rgba(255,255,255,0.2)',
                            dotColor: '#22d3ee',
                            selectedDotColor: '#0f172a',
                            arrowColor: '#22d3ee',
                            monthTextColor: '#fff',
                            indicatorColor: '#22d3ee',
                            textDayFontWeight: '500',
                            textMonthFontWeight: '800',
                            textDayHeaderFontWeight: '600',
                            textDayFontSize: 16,
                            textMonthFontSize: 18,
                            textDayHeaderFontSize: 14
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
                            showsVerticalScrollIndicator={false}
                        />
                    </View>
                </View>
            </TabScreenWrapper>
        </BackgroundGradient>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: 'transparent' },
    header: { padding: 20, paddingTop: 60, backgroundColor: 'transparent' },
    headerTitle: { fontSize: 28, fontWeight: '800', color: '#fff', letterSpacing: -0.5 },
    listSection: { flex: 1, padding: 20 },
    sectionLabel: { fontSize: 20, fontWeight: '700', marginBottom: 15, color: '#fff' },
});

