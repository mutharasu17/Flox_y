import React, { useState } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors, Spacing } from '../../theme/theme';
import { usePrayerStore } from '../../stores/prayerStore';
import { Ionicons } from '@expo/vector-icons';

export default function PrayerFeedScreen() {
    const { prayers, addPrayer } = usePrayerStore();
    const [newPrayer, setNewPrayer] = useState('');

    const handlePost = () => {
        if (!newPrayer.trim()) return;
        addPrayer({
            id: Date.now().toString(),
            text: newPrayer,
            author: 'Me',
            likes: 0,
            timestamp: new Date().toISOString(),
        });
        setNewPrayer('');
    };

    return (
        <View style={styles.container}>
            <Text style={styles.headerTitle}>Prayer Wall</Text>

            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Share a prayer request..."
                    value={newPrayer}
                    onChangeText={setNewPrayer}
                    multiline
                />
                <TouchableOpacity style={styles.postButton} onPress={handlePost}>
                    <Text style={styles.postButtonText}>Post</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={prayers}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <View style={styles.cardHeader}>
                            <Ionicons name="person-circle-outline" size={32} color={Colors.textLight} />
                            <Text style={styles.author}>{item.author}</Text>
                        </View>
                        <Text style={styles.text}>{item.text}</Text>
                        <View style={styles.actions}>
                            <TouchableOpacity style={styles.actionButton}>
                                <Ionicons name="heart-outline" size={20} color={Colors.textLight} />
                                <Text style={styles.actionText}>Praying</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background, paddingTop: Spacing.xl },
    headerTitle: { fontSize: 24, fontWeight: 'bold', color: Colors.primary, marginLeft: Spacing.m, marginBottom: Spacing.m },
    inputContainer: { backgroundColor: Colors.white, padding: Spacing.m, marginBottom: Spacing.s },
    input: { borderWidth: 1, borderColor: Colors.border, borderRadius: 8, padding: Spacing.s, height: 80, textAlignVertical: 'top', marginBottom: Spacing.s },
    postButton: { backgroundColor: Colors.secondary, padding: Spacing.s, borderRadius: 8, alignSelf: 'flex-end', paddingHorizontal: Spacing.l },
    postButtonText: { color: Colors.white, fontWeight: 'bold' },
    card: { backgroundColor: Colors.white, padding: Spacing.m, marginBottom: Spacing.s },
    cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.s },
    author: { fontWeight: 'bold', marginLeft: Spacing.s },
    text: { fontSize: 16, marginBottom: Spacing.m },
    actions: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: Colors.border, paddingTop: Spacing.s },
    actionButton: { flexDirection: 'row', alignItems: 'center' },
    actionText: { marginLeft: 4, color: Colors.textLight },
});
