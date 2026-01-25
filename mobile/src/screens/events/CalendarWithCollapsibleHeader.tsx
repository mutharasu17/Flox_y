import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import CollapsibleHeader from '../../components/common/CollapsibleHeader';

// Dummy calendar content
const CalendarContent = () => {
    const events = [
        { id: 1, title: 'Sunday Service', date: 'Today', time: '10:00 AM', type: 'service' },
        { id: 2, title: 'Bible Study', date: 'Tomorrow', time: '7:00 PM', type: 'study' },
        { id: 3, title: 'Youth Meeting', date: 'Friday', time: '6:00 PM', type: 'youth' },
        { id: 4, title: 'Prayer Group', date: 'Saturday', time: '8:00 AM', type: 'prayer' },
        { id: 5, title: 'Community Outreach', date: 'Sunday', time: '2:00 PM', type: 'outreach' },
    ];

    return (
        <View style={styles.contentContainer}>
            <Text style={styles.sectionTitle}>Upcoming Events</Text>
            
            {events.map((event) => (
                <TouchableOpacity key={event.id} style={styles.eventCard}>
                    <View style={styles.eventHeader}>
                        <View style={styles.eventDate}>
                            <Text style={styles.eventDateText}>{event.date}</Text>
                            <Text style={styles.eventTimeText}>{event.time}</Text>
                        </View>
                        <View style={[styles.eventType, { backgroundColor: getTypeColor(event.type) }]}>
                            <Text style={styles.eventTypeText}>{event.type}</Text>
                        </View>
                    </View>
                    <Text style={styles.eventTitle}>{event.title}</Text>
                </TouchableOpacity>
            ))}
        </View>
    );
};

const getTypeColor = (type: string) => {
    const colors = {
        service: '#22d3ee',
        study: '#3b82f6',
        youth: '#8b5cf6',
        prayer: '#10b981',
        outreach: '#f59e0b',
    };
    return colors[type] || '#6b7280';
};

export default function CalendarWithCollapsibleHeader() {
    // Custom expanded content for calendar
    const renderExpandedContent = () => (
        <View style={styles.customExpandedContent}>
            <Text style={styles.monthText}>January 2026</Text>
            <Text style={styles.yearText}>2026</Text>
            
            {/* Calendar mini view */}
            <View style={styles.miniCalendar}>
                <View style={styles.calendarGrid}>
                    {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
                        <Text key={index} style={styles.calendarDayHeader}>{day}</Text>
                    ))}
                    {Array.from({ length: 31 }, (_, i) => i + 1).map((date) => (
                        <TouchableOpacity key={date} style={styles.calendarDay}>
                            <Text style={[
                                styles.calendarDayText,
                                date === 25 && styles.todayText
                            ]}>
                                {date}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>
        </View>
    );

    // Custom right component for collapsed state
    const renderRightComponent = () => (
        <TouchableOpacity style={styles.addButton}>
            <Ionicons name="add" size={24} color="#fff" />
        </TouchableOpacity>
    );

    return (
        <CollapsibleHeader
            title="Calendar"
            backgroundColor={['#059669', '#047857']}
            renderExpandedContent={renderExpandedContent}
            rightComponent={renderRightComponent()}
        >
            <CalendarContent />
        </CollapsibleHeader>
    );
}

const styles = StyleSheet.create({
    contentContainer: {
        padding: 20,
    },
    sectionTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: '#fff',
        marginBottom: 20,
    },
    eventCard: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    eventHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    eventDate: {
        alignItems: 'center',
    },
    eventDateText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#fff',
    },
    eventTimeText: {
        fontSize: 12,
        color: 'rgba(255, 255, 255, 0.7)',
        marginTop: 2,
    },
    eventType: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
    },
    eventTypeText: {
        fontSize: 10,
        fontWeight: '600',
        color: '#fff',
    },
    eventTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#fff',
    },
    customExpandedContent: {
        alignItems: 'center',
        paddingTop: 40,
    },
    monthText: {
        fontSize: 32,
        fontWeight: '700',
        color: '#fff',
        marginBottom: 4,
    },
    yearText: {
        fontSize: 18,
        color: 'rgba(255, 255, 255, 0.8)',
        marginBottom: 30,
    },
    miniCalendar: {
        width: '80%',
    },
    calendarGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
    },
    calendarDayHeader: {
        width: '14%',
        textAlign: 'center',
        fontSize: 12,
        fontWeight: '600',
        color: 'rgba(255, 255, 255, 0.7)',
        paddingVertical: 8,
    },
    calendarDay: {
        width: '14%',
        alignItems: 'center',
        paddingVertical: 8,
    },
    calendarDayText: {
        fontSize: 14,
        color: '#fff',
    },
    todayText: {
        backgroundColor: '#22d3ee',
        color: '#000',
        width: 24,
        height: 24,
        borderRadius: 12,
        textAlign: 'center',
        lineHeight: 24,
        fontWeight: '600',
    },
    addButton: {
        padding: 8,
        borderRadius: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
    },
});
