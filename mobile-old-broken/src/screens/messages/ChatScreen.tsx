import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../theme/theme';
import { useAuthStore } from '../../store/useAuthStore';
import { apiService } from '../../services/apiService';
import io from 'socket.io-client';

const SOCKET_URL = 'http://localhost:5000'; // Update with your IP

export default function ChatScreen({ route }: any) {
    const { otherUID, userName } = route.params;
    const { user } = useAuthStore();
    const [messages, setMessages] = useState<any[]>([]);
    const [text, setText] = useState('');
    const [convId, setConvId] = useState<string | null>(null);
    const [socket, setSocket] = useState<any>(null);

    useEffect(() => {
        const s = io(SOCKET_URL);
        setSocket(s);

        initChat();

        s.on('receive_message', (msg) => {
            setMessages(prev => [...prev, msg]);
        });

        return () => { s.disconnect(); };
    }, []);

    const initChat = async () => {
        const { data } = await apiService.getOrCreateConversation(otherUID);
        setConvId(data.id);
        socket?.emit('join_conversation', data.id);
        const msgs = await apiService.getMessages(data.id);
        setMessages(msgs.data);
    };

    const handleSend = async () => {
        if (!text.trim() || !convId) return;
        const msgData = { conversationId: convId, content: text, senderUID: user?.uid };

        await apiService.sendMessage(convId, text);
        socket.emit('send_message', msgData);
        setText('');
    };

    return (
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>{userName}</Text>
            </View>

            <FlatList
                data={messages}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item }) => (
                    <View style={[styles.bubble, item.senderUID === user?.uid ? styles.myBubble : styles.theirBubble]}>
                        <Text style={[styles.msgText, item.senderUID === user?.uid && { color: '#FFF' }]}>{item.content}</Text>
                    </View>
                )}
                contentContainerStyle={{ padding: 15 }}
            />

            <View style={styles.inputArea}>
                <TextInput
                    style={styles.input}
                    placeholder="Type a message..."
                    value={text}
                    onChangeText={setText}
                />
                <TouchableOpacity style={styles.sendBtn} onPress={handleSend}>
                    <Ionicons name="send" size={24} color="#FFF" />
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#FFF' },
    header: { padding: 20, paddingTop: 60, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
    headerTitle: { fontSize: 18, fontWeight: 'bold' },
    bubble: { maxWidth: '80%', padding: 12, borderRadius: 20, marginBottom: 10 },
    myBubble: { alignSelf: 'flex-end', backgroundColor: Colors.primary },
    theirBubble: { alignSelf: 'flex-start', backgroundColor: '#F1F5F9' },
    msgText: { fontSize: 16 },
    inputArea: { flexDirection: 'row', padding: 15, alignItems: 'center', borderTopWidth: 1, borderTopColor: '#F1F5F9' },
    input: { flex: 1, backgroundColor: '#F8FAFC', borderRadius: 20, paddingHorizontal: 15, paddingVertical: 10, marginRight: 10 },
    sendBtn: { backgroundColor: Colors.primary, width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center' },
});
