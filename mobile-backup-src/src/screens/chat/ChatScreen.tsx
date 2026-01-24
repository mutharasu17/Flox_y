import React, { useEffect, useState, useRef } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { Colors, Spacing } from '../../theme/theme';
import { subscribeToMessages, sendMessage, Message } from '../../services/chat/chatService';
import { useAuthStore } from '../../stores/authStore';
import { Ionicons } from '@expo/vector-icons';

export default function ChatScreen() {
    const route = useRoute<any>();
    const navigation = useNavigation();
    const { conversationId, recipientName } = route.params;
    const [messages, setMessages] = useState<Message[]>([]);
    const [inputText, setInputText] = useState('');
    const currentUser = useAuthStore(state => state.user) || { uid: 'test-user-id', displayName: 'Me' };
    const flatListRef = useRef<FlatList>(null);

    useEffect(() => {
        navigation.setOptions({ title: recipientName || 'Chat' });
        if (conversationId) {
            const unsubscribe = subscribeToMessages(conversationId, (msgs) => {
                setMessages(msgs);
            });
            return () => unsubscribe();
        }
    }, [conversationId]);

    const handleSend = async () => {
        if (!inputText.trim()) return;

        try {
            if (conversationId) {
                await sendMessage(conversationId, currentUser.uid, inputText, currentUser.displayName || 'User');
                setInputText('');
            }
        } catch (error) {
            console.error(error);
        }
    };

    const renderItem = ({ item }: { item: Message }) => {
        const isMe = item.user._id === currentUser.uid;
        return (
            <View style={[styles.bubbleContainer, isMe ? styles.rightContainer : styles.leftContainer]}>
                <View style={[styles.bubble, isMe ? styles.rightBubble : styles.leftBubble]}>
                    <Text style={[styles.text, isMe ? styles.rightText : styles.leftText]}>{item.text}</Text>
                </View>
            </View>
        );
    };

    return (
        <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={90}>
            <FlatList
                ref={flatListRef}
                data={messages}
                renderItem={renderItem}
                keyExtractor={item => item._id}
                inverted
                contentContainerStyle={styles.list}
            />
            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    value={inputText}
                    onChangeText={setInputText}
                    placeholder="Type a message..."
                />
                <TouchableOpacity onPress={handleSend} style={styles.sendButton}>
                    <Ionicons name="send" size={24} color={Colors.primary} />
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.white },
    list: { padding: Spacing.s },
    bubbleContainer: { marginBottom: Spacing.s, width: '100%' },
    rightContainer: { alignItems: 'flex-end' },
    leftContainer: { alignItems: 'flex-start' },
    bubble: { maxWidth: '80%', padding: Spacing.m, borderRadius: 16 },
    rightBubble: { backgroundColor: Colors.primary, borderBottomRightRadius: 4 },
    leftBubble: { backgroundColor: Colors.background, borderBottomLeftRadius: 4 },
    text: { fontSize: 16 },
    rightText: { color: Colors.white },
    leftText: { color: Colors.text },
    inputContainer: { flexDirection: 'row', padding: Spacing.s, borderTopWidth: 1, borderTopColor: Colors.border, alignItems: 'center' },
    input: { flex: 1, borderWidth: 1, borderColor: Colors.border, borderRadius: 20, paddingHorizontal: Spacing.m, paddingVertical: 8, marginRight: Spacing.s },
    sendButton: { padding: Spacing.s },
});
