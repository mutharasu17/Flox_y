import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StyleSheet,
    SafeAreaView,
    RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';

interface Notification {
    id: string;
    title: string;
    message: string;
    type: 'prayer' | 'community' | 'sermon' | 'event' | 'system';
    timestamp: Date;
    read: boolean;
}

import { BackgroundGradient } from '../components/common/BackgroundGradient';
import { TabScreenWrapper } from '../components/common/TabScreenWrapper';

const NotificationScreen = ({ navigation }: any) => {
    const { user } = useApp();
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {
        loadNotifications();
    }, []);

    const loadNotifications = async () => {
        // Mock notifications
        const mockNotifications: Notification[] = [
            {
                id: '1',
                title: 'New Prayer Request',
                message: 'John Smith requested prayers for healing',
                type: 'prayer',
                timestamp: new Date(Date.now() - 1000 * 60 * 5),
                read: false,
            },
            {
                id: '2',
                title: 'Community Update',
                message: 'Sarah joined your prayer group',
                type: 'community',
                timestamp: new Date(Date.now() - 1000 * 60 * 30),
                read: false,
            },
            {
                id: '3',
                title: 'New Sermon Available',
                message: "Watch this week's sermon on Faith",
                type: 'sermon',
                timestamp: new Date(Date.now() - 1000 * 60 * 60),
                read: true,
            },
            {
                id: '4',
                title: 'Event Reminder',
                message: 'Bible Study starts in 2 hours',
                type: 'event',
                timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
                read: true,
            },
        ];
        setNotifications(mockNotifications);
    };

    const onRefresh = async () => {
        setRefreshing(true);
        await loadNotifications();
        setRefreshing(false);
    };

    const markAsRead = (id: string) => {
        setNotifications(prev =>
            prev.map(notif =>
                notif.id === id ? { ...notif, read: true } : notif
            )
        );
    };

    const getNotificationIcon = (type: string) => {
        switch (type) {
            case 'prayer': return 'heart';
            case 'community': return 'people';
            case 'sermon': return 'book';
            case 'event': return 'calendar';
            default: return 'notifications';
        }
    };

    const getNotificationColor = (type: string) => {
        switch (type) {
            case 'prayer': return '#ef4444';
            case 'community': return '#22d3ee';
            case 'sermon': return '#8b5cf6';
            case 'event': return '#f59e0b';
            default: return '#64748b';
        }
    };

    const formatTimestamp = (date: Date) => {
        const now = new Date();
        const diff = now.getTime() - date.getTime();
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);

        if (minutes < 1) return 'Just now';
        if (minutes < 60) return `${minutes}m ago`;
        if (hours < 24) return `${hours}h ago`;
        return `${days}d ago`;
    };

    const renderNotification = ({ item }: { item: Notification }) => (
        <TouchableOpacity
            style={[styles.notificationItem, !item.read && styles.unread]}
            onPress={() => markAsRead(item.id)}
        >
            <View style={[styles.iconContainer, { backgroundColor: getNotificationColor(item.type) }]}>
                <Ionicons
                    name={getNotificationIcon(item.type)}
                    size={20}
                    color="#fff"
                />
            </View>
            <View style={styles.content}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.message}>{item.message}</Text>
                <Text style={styles.timestamp}>{formatTimestamp(item.timestamp)}</Text>
            </View>
            {!item.read && <View style={styles.unreadDot} />}
        </TouchableOpacity>
    );

    return (
        <BackgroundGradient>
            <TabScreenWrapper>
                <SafeAreaView style={styles.container}>
                    <View style={styles.header}>
                        <Text style={styles.headerTitle}>Notifications</Text>
                        <TouchableOpacity onPress={onRefresh}>
                            <Ionicons name="refresh" size={24} color="#22d3ee" />
                        </TouchableOpacity>
                    </View>

                    <FlatList
                        data={notifications}
                        renderItem={renderNotification}
                        keyExtractor={(item) => item.id}
                        refreshControl={
                            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#22d3ee" />
                        }
                        contentContainerStyle={styles.list}
                        showsVerticalScrollIndicator={false}
                    />

                    {notifications.length === 0 && (
                        <View style={styles.emptyState}>
                            <Ionicons name="notifications-off" size={48} color="#64748b" />
                            <Text style={styles.emptyText}>No notifications yet</Text>
                            <Text style={styles.emptySubtext}>We'll notify you when something new happens</Text>
                        </View>
                    )}
                </SafeAreaView>
            </TabScreenWrapper>
        </BackgroundGradient>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0f172a',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#1e293b',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
    },
    list: {
        padding: 20,
    },
    notificationItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        marginBottom: 12,
        backgroundColor: '#1e293b',
        borderRadius: 12,
    },
    unread: {
        backgroundColor: '#1e293b',
        borderLeftWidth: 3,
        borderLeftColor: '#22d3ee',
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    content: {
        flex: 1,
    },
    title: {
        fontSize: 16,
        fontWeight: '600',
        color: '#fff',
        marginBottom: 4,
    },
    message: {
        fontSize: 14,
        color: '#94a3b8',
        marginBottom: 4,
    },
    timestamp: {
        fontSize: 12,
        color: '#64748b',
    },
    unreadDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#22d3ee',
    },
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
    },
    emptyText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#fff',
        marginTop: 16,
        marginBottom: 8,
    },
    emptySubtext: {
        fontSize: 14,
        color: '#64748b',
        textAlign: 'center',
    },
});

export default NotificationScreen;
