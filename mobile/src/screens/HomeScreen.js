import React, { useState } from 'react';
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StyleSheet,
    SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import PostCard from '../components/PostCard';
import CreatePostModal from '../components/CreatePostModal';
import { colors } from '../utils/helpers';

const HomeScreen = ({ navigation }) => {
    const { allPosts } = useApp();
    const [selectedTab, setSelectedTab] = useState('forYou');
    const [showCreatePost, setShowCreatePost] = useState(false);

    const renderPost = ({ item }) => (
        <PostCard
            post={item}
            onPress={() => navigation.navigate('PostDetail', { post: item })}
        />
    );

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>FaithConnect</Text>
            </View>

            {/* Tab Selector */}
            <View style={styles.tabContainer}>
                <TouchableOpacity
                    style={[
                        styles.tab,
                        selectedTab === 'forYou' && styles.activeTab,
                    ]}
                    onPress={() => setSelectedTab('forYou')}
                >
                    <Text
                        style={[
                            styles.tabText,
                            selectedTab === 'forYou' && styles.activeTabText,
                        ]}
                    >
                        For You
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[
                        styles.tab,
                        selectedTab === 'following' && styles.activeTab,
                    ]}
                    onPress={() => setSelectedTab('following')}
                >
                    <Text
                        style={[
                            styles.tabText,
                            selectedTab === 'following' && styles.activeTabText,
                        ]}
                    >
                        Following
                    </Text>
                </TouchableOpacity>
            </View>

            {/* Feed */}
            <FlatList
                data={allPosts}
                renderItem={renderPost}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.feedContent}
            />

            {/* Floating Action Button */}
            <TouchableOpacity
                style={styles.fab}
                onPress={() => setShowCreatePost(true)}
            >
                <Ionicons name="add" size={32} color="#fff" />
            </TouchableOpacity>

            {/* Create Post Modal */}
            <CreatePostModal
                visible={showCreatePost}
                onClose={() => setShowCreatePost(false)}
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
    feedContent: {
        paddingTop: 8,
        paddingBottom: 80,
    },
    fab: {
        position: 'absolute',
        bottom: 24,
        right: 24,
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
});

export default HomeScreen;
