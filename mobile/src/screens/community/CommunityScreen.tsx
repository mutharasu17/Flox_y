import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, TextInput, Alert, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors, Spacing } from '../../theme/theme';
import { useAuthStore } from '../../stores/authStore';
import { Ionicons } from '@expo/vector-icons';

interface Community {
  id: string;
  name: string;
  description?: string;
  avatarUrl?: string;
  memberCount: number;
  lastMessage?: {
    content: string;
    senderName: string;
    timestamp: string;
  };
}

interface CommunityMessage {
  id: string;
  content: string;
  senderName: string;
  senderAvatar?: string;
  timestamp: string;
  isOwn: boolean;
  expiresAt?: string;
}

export default function CommunityScreen() {
  const [communities, setCommunities] = useState<Community[]>([]);
  const [selectedCommunity, setSelectedCommunity] = useState<Community | null>(null);
  const [messages, setMessages] = useState<CommunityMessage[]>([]);
  const [messageText, setMessageText] = useState('');
  const [showNewCommunity, setShowNewCommunity] = useState(false);
  const [newCommunityName, setNewCommunityName] = useState('');
  const [activeView, setActiveView] = useState<'communities' | 'global'>('communities');
  const navigation = useNavigation<any>();
  const currentUser = useAuthStore(state => state.user);

  useEffect(() => {
    // Mock data - replace with real API calls
    const mockCommunities: Community[] = [
      {
        id: '1',
        name: 'General Chat',
        description: 'Community for everyone',
        memberCount: 1234,
        lastMessage: {
          content: 'Welcome to the community!',
          senderName: 'Admin',
          timestamp: '2 min ago'
        }
      },
      {
        id: '2',
        name: 'Tech Talk',
        description: 'Discuss technology and coding',
        memberCount: 567,
        lastMessage: {
          content: 'Anyone working on React Native?',
          senderName: 'DevUser',
          timestamp: '15 min ago'
        }
      },
      {
        id: '3',
        name: 'Random',
        description: 'Random conversations',
        memberCount: 890,
        lastMessage: {
          content: 'How is everyone today?',
          senderName: 'RandomUser',
          timestamp: '1 hour ago'
        }
      }
    ];
    setCommunities(mockCommunities);
  }, []);

  useEffect(() => {
    // Add mock global broadcast messages when switching to global view
    if (activeView === 'global') {
      const mockGlobalMessages: CommunityMessage[] = [
        {
          id: 'global1',
          content: '🎉 Welcome to the Global Broadcast! This message goes to ALL users!',
          senderName: 'System',
          timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 minutes ago
          isOwn: false,
          expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 'global2',
          content: '📢 Important: All messages auto-delete after 24 hours for privacy!',
          senderName: 'Admin',
          timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(), // 1 hour ago
          isOwn: false,
          expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
        }
      ];
      setMessages(mockGlobalMessages);
    } else {
      // Clear messages when switching away from global view
      setMessages([]);
    }
  }, [activeView]);

  const handleSelectCommunity = (community: Community) => {
    setSelectedCommunity(community);
    // Load messages for this community
    const mockMessages: CommunityMessage[] = [
      {
        id: '1',
        content: 'Welcome to ' + community.name + '! 🎉',
        senderName: 'System',
        timestamp: new Date().toISOString(),
        isOwn: false,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() // 24 hours
      }
    ];
    setMessages(mockMessages);
  };

  const handleSendGlobalMessage = () => {
    if (!messageText.trim()) return;

    const newMessage: CommunityMessage = {
      id: Date.now().toString(),
      content: messageText,
      senderName: currentUser?.displayName || 'Anonymous',
      senderAvatar: currentUser?.photoURL,
      timestamp: new Date().toISOString(),
      isOwn: true,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() // Auto-delete in 24 hours
    };

    setMessages(prev => [...prev, newMessage]);
    setMessageText('');

    // TODO: Send to backend API
    Alert.alert('Global Broadcast Sent', 'Your message will be delivered to ALL users and auto-delete in 24 hours');
  };

  const handleSendMessage = () => {
    if (!messageText.trim() || !selectedCommunity) return;

    const newMessage: CommunityMessage = {
      id: Date.now().toString(),
      content: messageText,
      senderName: currentUser?.displayName || 'Anonymous',
      senderAvatar: currentUser?.photoURL,
      timestamp: new Date().toISOString(),
      isOwn: true,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() // Auto-delete in 24 hours
    };

    setMessages(prev => [...prev, newMessage]);
    setMessageText('');

    // TODO: Send to backend via Socket.io or API
    Alert.alert('Message Sent', 'Your message will auto-delete in 24 hours');
  };

  const handleCreateCommunity = () => {
    if (!newCommunityName.trim()) {
      Alert.alert('Error', 'Please enter a community name');
      return;
    }

    const newCommunity: Community = {
      id: Date.now().toString(),
      name: newCommunityName,
      description: 'New community',
      memberCount: 1,
      lastMessage: {
        content: 'Community created!',
        senderName: currentUser?.displayName || 'Anonymous',
        timestamp: 'Just now'
      }
    };

    setCommunities(prev => [...prev, newCommunity]);
    setNewCommunityName('');
    setShowNewCommunity(false);
    Alert.alert('Success', 'Community created successfully!');
  };

  const renderCommunityItem = ({ item }: { item: Community }) => (
    <TouchableOpacity
      style={styles.communityItem}
      onPress={() => handleSelectCommunity(item)}
    >
      <View style={styles.avatar}>
        {item.avatarUrl ? (
          <Image source={{ uri: item.avatarUrl }} style={styles.avatarImage} />
        ) : (
          <Ionicons name="people" size={24} color={Colors.white} />
        )}
      </View>
      <View style={styles.communityInfo}>
        <Text style={styles.communityName}>{item.name}</Text>
        <Text style={styles.memberCount}>{item.memberCount} members</Text>
        {item.lastMessage && (
          <Text style={styles.lastMessage} numberOfLines={1}>
            {item.lastMessage.senderName}: {item.lastMessage.content}
          </Text>
        )}
      </View>
      <View style={styles.meta}>
        <Text style={styles.timestamp}>{item.lastMessage?.timestamp}</Text>
        <Ionicons name="chevron-forward" size={20} color={Colors.textLight} />
      </View>
    </TouchableOpacity>
  );

  const renderMessage = ({ item }: { item: CommunityMessage }) => (
    <View style={[styles.messageContainer, item.isOwn && styles.ownMessage]}>
      <View style={styles.messageHeader}>
        <Text style={styles.senderName}>{item.senderName}</Text>
        <Text style={styles.messageTime}>
          {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </Text>
        {item.expiresAt && (
          <Text style={styles.expiresText}>🕒 24h</Text>
        )}
      </View>
      <View style={[styles.messageBubble, item.isOwn && styles.ownMessageBubble]}>
        <Text style={[styles.messageText, item.isOwn && styles.ownMessageText]}>{item.content}</Text>
      </View>
    </View>
  );

  if (selectedCommunity) {
    return (
      <View style={styles.container}>
        <View style={styles.chatHeader}>
          <TouchableOpacity onPress={() => setSelectedCommunity(null)}>
            <Ionicons name="arrow-back" size={24} color={Colors.primary} />
          </TouchableOpacity>
          <View style={styles.headerInfo}>
            <Text style={styles.headerTitle}>{selectedCommunity.name}</Text>
            <Text style={styles.memberCount}>{selectedCommunity.memberCount} members</Text>
          </View>
          <TouchableOpacity>
            <Ionicons name="information-circle" size={24} color={Colors.primary} />
          </TouchableOpacity>
        </View>

        <FlatList
          data={messages}
          keyExtractor={item => item.id}
          renderItem={renderMessage}
          style={styles.messagesList}
          contentContainerStyle={{ padding: Spacing.m }}
        />

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            placeholder="Type a message (auto-deletes in 24h)..."
            value={messageText}
            onChangeText={setMessageText}
            multiline
          />
          <TouchableOpacity
            style={[styles.sendButton, !messageText.trim() && styles.sendButtonDisabled]}
            onPress={handleSendMessage}
            disabled={!messageText.trim()}
          >
            <Ionicons name="send" size={20} color={Colors.white} />
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Communities</Text>
        <TouchableOpacity onPress={() => setShowNewCommunity(true)}>
          <Ionicons name="add-circle" size={28} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      {/* View Switcher */}
      <View style={styles.viewSwitcher}>
        <TouchableOpacity
          style={[styles.viewTab, activeView === 'communities' && styles.activeViewTab]}
          onPress={() => setActiveView('communities')}
        >
          <Text style={[styles.viewTabText, activeView === 'communities' && styles.activeViewTabText]}>
            <Ionicons name="people" size={16} /> Communities
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.viewTab, activeView === 'global' && styles.activeViewTab]}
          onPress={() => setActiveView('global')}
        >
          <Text style={[styles.viewTabText, activeView === 'global' && styles.activeViewTabText]}>
            <Ionicons name="globe" size={16} /> Global Broadcast
          </Text>
        </TouchableOpacity>
      </View>

      {activeView === 'communities' ? (
        <>
          {showNewCommunity && (
            <View style={styles.newCommunityContainer}>
              <TextInput
                style={styles.communityInput}
                placeholder="Community name..."
                value={newCommunityName}
                onChangeText={setNewCommunityName}
              />
              <TouchableOpacity style={styles.createButton} onPress={handleCreateCommunity}>
                <Text style={styles.createButtonText}>Create</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setShowNewCommunity(false)}>
                <Ionicons name="close" size={24} color={Colors.textLight} />
              </TouchableOpacity>
            </View>
          )}

          <FlatList
            data={communities}
            keyExtractor={item => item.id}
            renderItem={renderCommunityItem}
            ListEmptyComponent={
              <Text style={styles.empty}>No communities yet. Create one!</Text>
            }
          />
        </>
      ) : (
        // Global Broadcast View
        <View style={styles.globalBroadcastContainer}>
          <View style={styles.globalHeader}>
            <Ionicons name="globe" size={32} color={Colors.primary} />
            <Text style={styles.globalTitle}>Global Broadcast</Text>
            <Text style={styles.globalSubtitle}>Send message to ALL users</Text>
          </View>

          <FlatList
            data={messages}
            keyExtractor={item => item.id}
            renderItem={renderMessage}
            style={styles.messagesList}
            contentContainerStyle={{ padding: Spacing.m }}
            ListEmptyComponent={
              <Text style={styles.empty}>No global broadcasts yet. Be the first!</Text>
            }
          />

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.textInput}
              placeholder="Broadcast to ALL users (auto-deletes in 24h)..."
              value={messageText}
              onChangeText={setMessageText}
              multiline
            />
            <TouchableOpacity
              style={[styles.sendButton, !messageText.trim() && styles.sendButtonDisabled]}
              onPress={handleSendGlobalMessage}
              disabled={!messageText.trim()}
            >
              <Ionicons name="send" size={20} color={Colors.white} />
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.white },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.m,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerTitle: { fontSize: 24, fontWeight: 'bold' },
  newCommunityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.m,
    backgroundColor: Colors.background,
    gap: Spacing.s,
  },
  communityInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: Spacing.m,
    paddingVertical: Spacing.s,
  },
  createButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.m,
    paddingVertical: Spacing.s,
    borderRadius: 8,
  },
  createButtonText: { color: Colors.white, fontWeight: 'bold' },
  communityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.m,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.m,
  },
  avatarImage: { width: 50, height: 50, borderRadius: 25 },
  communityInfo: { flex: 1 },
  communityName: { fontWeight: 'bold', fontSize: 16 },
  memberCount: { color: Colors.textLight, fontSize: 12 },
  lastMessage: { color: Colors.textLight, fontSize: 14, marginTop: 2 },
  meta: { alignItems: 'flex-end' },
  timestamp: { color: Colors.textLight, fontSize: 12 },
  empty: { textAlign: 'center', marginTop: 20, color: Colors.textLight },
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.m,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    gap: Spacing.m,
  },
  headerInfo: { flex: 1 },
  messagesList: { flex: 1 },
  messageContainer: { marginBottom: Spacing.m },
  ownMessage: { alignItems: 'flex-end' },
  messageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
    gap: Spacing.s,
  },
  senderName: { fontWeight: 'bold', fontSize: 12 },
  messageTime: { color: Colors.textLight, fontSize: 10 },
  expiresText: { color: Colors.error, fontSize: 10 },
  messageBubble: {
    backgroundColor: Colors.background,
    padding: Spacing.m,
    borderRadius: 16,
    maxWidth: '80%',
  },
  ownMessageBubble: {
    backgroundColor: Colors.primary,
  },
  messageText: { fontSize: 14 },
  ownMessageText: { color: Colors.white },
  inputContainer: {
    flexDirection: 'row',
    padding: Spacing.m,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    gap: Spacing.s,
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 20,
    paddingHorizontal: Spacing.m,
    paddingVertical: Spacing.s,
    maxHeight: 100,
  },
  sendButton: {
    backgroundColor: Colors.primary,
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: { backgroundColor: Colors.border },
  viewSwitcher: {
    flexDirection: 'row',
    backgroundColor: Colors.background,
    borderRadius: 8,
    padding: 4,
    marginBottom: Spacing.m,
  },
  viewTab: {
    flex: 1,
    paddingVertical: Spacing.s,
    paddingHorizontal: Spacing.m,
    borderRadius: 6,
    alignItems: 'center',
  },
  activeViewTab: {
    backgroundColor: Colors.primary,
  },
  viewTabText: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.textLight,
  },
  activeViewTabText: {
    color: Colors.white,
  },
  globalBroadcastContainer: {
    flex: 1,
  },
  globalHeader: {
    alignItems: 'center',
    padding: Spacing.xl,
    backgroundColor: Colors.background,
  },
  globalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.primary,
    marginTop: Spacing.m,
  },
  globalSubtitle: {
    fontSize: 14,
    color: Colors.textLight,
    marginTop: 4,
  },
});
