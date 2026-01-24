import React, { useState } from 'react';
import {
    View,
    Text,
    FlatList,
    Image,
    TouchableOpacity,
    StyleSheet,
    SafeAreaView,
    TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { formatNumber, colors } from '../utils/helpers';

const DiscoverScreen = ({ navigation }) => {
    const { allUsers, user } = useApp();
    const [selectedTab, setSelectedTab] = useState('explore');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredUsers = allUsers.filter(
        (u) =>
            u.id !== user.id &&
            u.displayName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const renderUserCard = ({ item }) => (
        <View style={styles.userCard}>
            <Image source={{ uri: item.profileImage }} style={styles.avatar} />
            <View style={styles.userInfo}>
                <View style={styles.userHeader}>
                    <Text style={styles.userName}>{item.displayName}</Text>
                    {item.role === 'rabbi' || item.role === 'pastor' ? (
                        <Ionicons name="checkmark-circle" size={18} color={colors.primary} />
                    ) : null}
                </View>
                <Text style={styles.userBio} numberOfLines={2}>
                    {item.bio}
                </Text>
                <View style={styles.stats}>
                    <Text style={styles.statText}>
                        {formatNumber(item.followers)} followers
                    </Text>
                    <Text style={styles.statText}>•</Text>
                    <Text style={styles.statText}>{item.role}</Text>
                </View>
            </View>
            <View style={styles.actions}>
                <TouchableOpacity style={styles.followButton}>
                    <Text style={styles.followButtonText}>Follow</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.messageButton}
                    onPress={() =>
                        navigation.navigate('Chat', {
                            conversationId: `conv_${user.id}_${item.id}`,
                            otherUser: item,
                        })
                    }
                >
                    <Ionicons name="chatbubble-outline" size={20} color={colors.primary} />
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Discover</Text>
            </View>

            {/* Search Bar */}
            <View style={styles.searchContainer}>
                <Ionicons name="search" size={20} color={colors.textSecondary} />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search leaders..."
                    placeholderTextColor={colors.textSecondary}
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                />
                {searchQuery.length > 0 && (
                    <TouchableOpacity onPress={() => setSearchQuery('')}>
                        <Ionicons name="close-circle" size={20} color={colors.textSecondary} />
                    </TouchableOpacity>
                )}
            </View>

            {/* Tabs */}
            <View style={styles.tabContainer}>
                <TouchableOpacity
                    style={[styles.tab, selectedTab === 'myLeaders' && styles.activeTab]}
                    onPress={() => setSelectedTab('myLeaders')}
                >
                    <Text
                        style={[
                            styles.tabText,
                            selectedTab === 'myLeaders' && styles.activeTabText,
                        ]}
                    >
                        My Leaders
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.tab, selectedTab === 'explore' && styles.activeTab]}
                    onPress={() => setSelectedTab('explore')}
                >
                    <Text
                        style={[
                            styles.tabText,
                            selectedTab === 'explore' && styles.activeTabText,
                        ]}
                    >
                        Explore
                    </Text>
                </TouchableOpacity>
            </View>

            {/* Users List */}
            <FlatList
                data={filteredUsers}
                renderItem={renderUserCard}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.listContent}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        paddingHorizontal: 16,
        paddingVertical: 16,
        backgroundColor: colors.cardBackground,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colors.text,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.cardBackground,
        marginHorizontal: 16,
        marginVertical: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: colors.border,
    },
    searchInput: {
        flex: 1,
        fontSize: 15,
        color: colors.text,
        marginLeft: 12,
    },
    tabContainer: {
        flexDirection: 'row',
        backgroundColor: colors.cardBackground,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    tab: {
        flex: 1,
        paddingVertical: 16,
        alignItems: 'center',
    },
    activeTab: {
        borderBottomWidth: 3,
        borderBottomColor: colors.primary,
    },
    tabText: {
        fontSize: 15,
        fontWeight: '500',
        color: colors.textSecondary,
    },
    activeTabText: {
        color: colors.primary,
        fontWeight: '600',
    },
    listContent: {
        paddingTop: 8,
    },
    userCard: {
        flexDirection: 'row',
        backgroundColor: colors.cardBackground,
        padding: 16,
        marginBottom: 8,
    },
    avatar: {
        width: 64,
        height: 64,
        borderRadius: 32,
        marginRight: 12,
    },
    userInfo: {
        flex: 1,
    },
    userHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    userName: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text,
        marginRight: 6,
    },
    userBio: {
        fontSize: 14,
        color: colors.textSecondary,
        lineHeight: 20,
        marginBottom: 8,
    },
    stats: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    statText: {
        fontSize: 13,
        color: colors.textSecondary,
        marginRight: 8,
    },
    actions: {
        justifyContent: 'center',
        alignItems: 'flex-end',
    },
    followButton: {
        backgroundColor: colors.primary,
        paddingHorizontal: 20,
        paddingVertical: 8,
        borderRadius: 20,
        marginBottom: 8,
    },
    followButtonText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#fff',
    },
    messageButton: {
        padding: 8,
    },
});

export default DiscoverScreen;
