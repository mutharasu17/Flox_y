import React, { useState, useEffect, useRef } from 'react';
import {
    View,
    Text,
    FlatList,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { io, Socket } from 'socket.io-client';
import axios from 'axios';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '../store/useAuthStore';
import { Colors } from '../theme/theme';

// Configuration
const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:5000/api';
// Socket URL often simply the host without /api
const SOCKET_URL = process.env.EXPO_PUBLIC_SOCKET_URL || 'http://localhost:5000';

export interface PrayerRequest {
    id: string;
    firebaseUID: string;
    authorName?: string;
    text: string;
    prayCount: number;
    isPrayedByMe?: boolean; // Client-side helper
    createdAt: string;
}

export default function PrayerScreen() {
    const [prayers, setPrayers] = useState<PrayerRequest[]>([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [newPrayerText, setNewPrayerText] = useState('');
    const [error, setError] = useState<string | null>(null);

    const { user, token } = useAuthStore();
    const socketRef = useRef<Socket | null>(null);

    // 1. Setup Socket & Initial Fetch
    useEffect(() => {
        // Initialize Socket
        socketRef.current = io(SOCKET_URL, {
            transports: ['websocket'],
            auth: { token }, // Pass token if backend requires it for handshake
        });

        const socket = socketRef.current;

        socket.on('connect', () => {
            console.log('Socket connected');
        });

        // Real-time: New Prayer
        socket.on('new_prayer', (newPrayer: PrayerRequest) => {
            setPrayers((prev) => [newPrayer, ...prev]);
        });

        // Real-time: Prayer Update (e.g. pray count)
        socket.on('prayer_updated', (updatedPrayer: PrayerRequest) => {
            setPrayers((prev) =>
                prev.map((p) => (p.id === updatedPrayer.id ? { ...p, ...updatedPrayer } : p))
            );
        });

        fetchPrayers();

        return () => {
            socket.disconnect();
        };
    }, []);

    // 2. Fetch Prayers Function
    const fetchPrayers = async () => {
        try {
            setLoading(true);
            setError(null);
            // Backend should check IsPrayedByMe status based on auth token
            const response = await axios.get(`${API_URL}/prayers`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setPrayers(response.data);
        } catch (err: any) {
            console.error('Fetch error:', err);
            setError('Failed to load prayers. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // 3. Submit New Prayer
    const handlePostPrayer = async () => {
        if (!newPrayerText.trim()) return;
        if (!user) {
            Alert.alert('Authentication Required', 'Please log in to submit a prayer.');
            return;
        }

        setSubmitting(true);
        try {
            const response = await axios.post(
                `${API_URL}/prayers`,
                {
                    text: newPrayerText,
                    firebaseUID: user.uid, // Explicitly sending UID as requested
                    authorName: user.displayName || 'Anonymous',
                },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            // Optimistic update not needed if socket emits 'new_prayer' immediately,
            // but strictly speaking, we can add it here if socket is slow.
            // We'll rely on the socket 'new_prayer' event for duplication safety 
            // or append if unique. For simplicity in this demo, let's wait for socket/response.

            // If no socket logic on backend yet, manually add:
            // setPrayers(prev => [response.data, ...prev]);

            setNewPrayerText('');
        } catch (err: any) {
            Alert.alert('Error', 'Could not post prayer.');
        } finally {
            setSubmitting(false);
        }
    };

    // 4. Pray Action ("I prayed for this")
    const handlePrayAction = async (prayerId: string) => {
        // Optimistic Update
        setPrayers((prev) =>
            prev.map((p) => {
                if (p.id === prayerId) {
                    const wasPrayed = p.isPrayedByMe;
                    return {
                        ...p,
                        isPrayedByMe: !wasPrayed,
                        prayCount: wasPrayed ? p.prayCount - 1 : p.prayCount + 1,
                    };
                }
                return p;
            })
        );

        try {
            await axios.post(
                `${API_URL}/prayers/${prayerId}/pray`,
                { firebaseUID: user?.uid }, // Sending UID
                { headers: { Authorization: `Bearer ${token}` } }
            );
        } catch (err) {
            console.error('Pray action failed', err);
            // Revert optimistic update on failure
            setPrayers((prev) =>
                prev.map((p) => {
                    if (p.id === prayerId) {
                        // Revert logic would assume we track "previous" state, 
                        // simplistically just toggle back
                        const wasPrayed = !p.isPrayedByMe; // The state we mistakenly thought we were toggling TO
                        return {
                            ...p,
                            isPrayedByMe: !wasPrayed,
                            // If we thought we were removing, we add back. If adding, we remove.
                            prayCount: p.isPrayedByMe ? p.prayCount - 1 : p.prayCount + 1
                        };
                    }
                    return p;
                })
            );
            Alert.alert('Error', 'Failed to update prayer count');
        }
    };

    const renderItem = ({ item }: { item: PrayerRequest }) => (
        <View style={styles.card}>
            <View style={styles.cardHeader}>
                <View style={styles.avatarPlaceholder}>
                    <Text style={styles.avatarText}>
                        {item.authorName ? item.authorName[0].toUpperCase() : 'A'}
                    </Text>
                </View>
                <View>
                    <Text style={styles.author}>{item.authorName || 'Anonymous'}</Text>
                    <Text style={styles.date}>{new Date(item.createdAt).toLocaleDateString()}</Text>
                </View>
            </View>

            <Text style={styles.prayerText}>{item.text}</Text>

            <View style={styles.footer}>
                <TouchableOpacity
                    style={[styles.prayButton, item.isPrayedByMe && styles.prayedButton]}
                    onPress={() => handlePrayAction(item.id)}
                >
                    <Ionicons
                        name={item.isPrayedByMe ? 'heart' : 'heart-outline'}
                        size={20}
                        color={item.isPrayedByMe ? '#FFF' : Colors.primary}
                    />
                    <Text style={[styles.prayButtonText, item.isPrayedByMe && styles.prayedButtonText]}>
                        {item.isPrayedByMe ? 'Prayed' : 'I prayed'} {'•'} {item.prayCount}
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            {/* Header / Input Area */}
            <View style={styles.inputSection}>
                <Text style={styles.title}>Prayer Wall</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Share your prayer request..."
                    value={newPrayerText}
                    onChangeText={setNewPrayerText}
                    multiline
                />
                <TouchableOpacity
                    style={[styles.postButton, !newPrayerText.trim() && styles.postButtonDisabled]}
                    onPress={handlePostPrayer}
                    disabled={submitting || !newPrayerText.trim()}
                >
                    {submitting ? (
                        <ActivityIndicator color="#FFF" size="small" />
                    ) : (
                        <Text style={styles.postButtonText}>Post Prayer</Text>
                    )}
                </TouchableOpacity>
            </View>

            {/* Content Area */}
            {loading ? (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color={Colors.primary} />
                </View>
            ) : error ? (
                <View style={styles.errorContainer}>
                    <Text style={styles.errorText}>{error}</Text>
                    <TouchableOpacity onPress={fetchPrayers} style={styles.retryButton}>
                        <Text style={styles.retryText}>Retry</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <FlatList
                    data={prayers}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={styles.listContent}
                    refreshing={loading}
                    onRefresh={fetchPrayers}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F7FA',
    },
    inputSection: {
        backgroundColor: '#FFF',
        padding: 16,
        paddingTop: 60, // Safe area top
        borderBottomWidth: 1,
        borderBottomColor: '#E2E8F0',
    },
    title: {
        fontSize: 24,
        fontWeight: '800',
        color: Colors.primary,
        marginBottom: 16,
    },
    input: {
        backgroundColor: '#F7FAFC',
        borderRadius: 12,
        padding: 12,
        minHeight: 80,
        fontSize: 16,
        marginBottom: 12,
        textAlignVertical: 'top',
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    postButton: {
        backgroundColor: Colors.secondary,
        paddingVertical: 12,
        borderRadius: 25,
        alignItems: 'center',
        alignSelf: 'flex-end',
        paddingHorizontal: 24,
    },
    postButtonDisabled: {
        opacity: 0.5,
    },
    postButtonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 14,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 32,
    },
    errorText: {
        color: Colors.error,
        marginBottom: 16,
        textAlign: 'center',
    },
    retryButton: {
        padding: 12,
    },
    retryText: {
        color: Colors.primary,
        fontWeight: 'bold',
    },
    listContent: {
        padding: 16,
    },
    card: {
        backgroundColor: '#FFF',
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    avatarPlaceholder: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#E2E8F0',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    avatarText: {
        fontWeight: 'bold',
        color: '#4A5568',
        fontSize: 16,
    },
    author: {
        fontWeight: 'bold',
        color: '#2D3748',
        fontSize: 16,
    },
    date: {
        color: '#A0AEC0',
        fontSize: 12,
    },
    prayerText: {
        fontSize: 16,
        color: '#4A5568',
        lineHeight: 24,
        marginBottom: 16,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        borderTopWidth: 1,
        borderTopColor: '#F7FAFC',
        paddingTop: 12,
    },
    prayButton: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.primary,
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
    },
    prayedButton: {
        backgroundColor: Colors.primary,
    },
    prayButtonText: {
        marginLeft: 8,
        color: Colors.primary,
        fontWeight: '600',
        fontSize: 14,
    },
    prayedButtonText: {
        color: '#FFF',
    },
});
