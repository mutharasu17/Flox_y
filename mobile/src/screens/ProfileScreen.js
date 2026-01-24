import React from 'react';
import {
    View,
    Text,
    ScrollView,
    Image,
    TouchableOpacity,
    StyleSheet,
    SafeAreaView,
    FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import PostCard from '../components/PostCard';
import { formatNumber, colors } from '../utils/helpers';

const ProfileScreen = ({ navigation }) => {
    const { user, allPosts } = useApp();
    const userPosts = allPosts.filter((post) => post.userId === user.id);

    const renderPost = ({ item }) => (
        <PostCard
            post={item}
            onPress={() => navigation.navigate('PostDetail', { post: item })}
        />
    );

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity style={styles.menuButton}>
                        <Ionicons name="menu-outline" size={28} color={colors.text} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>{user.username}</Text>
                    <TouchableOpacity style={styles.settingsButton}>
                        <Ionicons name="settings-outline" size={24} color={colors.text} />
                    </TouchableOpacity>
                </View>

                {/* Profile Info */}
                <View style={styles.profileSection}>
                    <View style={styles.avatarContainer}>
                        <Image
                            source={{ uri: user.profileImage }}
                            style={styles.avatar}
                        />
                        <View style={styles.roleBadge}>
                            <Ionicons name="checkmark-circle" size={24} color={colors.primary} />
                        </View>
                    </View>

                    <Text style={styles.displayName}>{user.displayName}</Text>
                    <Text style={styles.role}>{user.role}</Text>
                    <Text style={styles.bio}>{user.bio}</Text>

                    {/* Stats */}
                    <View style={styles.stats}>
                        <View style={styles.statItem}>
                            <Text style={styles.statNumber}>
                                {formatNumber(userPosts.length)}
                            </Text>
                            <Text style={styles.statLabel}>Posts</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statItem}>
                            <Text style={styles.statNumber}>
                                {formatNumber(user.followers)}
                            </Text>
                            <Text style={styles.statLabel}>Followers</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statItem}>
                            <Text style={styles.statNumber}>
                                {formatNumber(user.following)}
                            </Text>
                            <Text style={styles.statLabel}>Following</Text>
                        </View>
                    </View>

                    {/* Action Buttons */}
                    <View style={styles.actionButtons}>
                        <TouchableOpacity style={styles.editButton}>
                            <Ionicons name="create-outline" size={20} color="#fff" />
                            <Text style={styles.editButtonText}>Edit Profile</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.shareButton}>
                            <Ionicons name="share-outline" size={20} color={colors.primary} />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Tabs */}
                <View style={styles.tabContainer}>
                    <TouchableOpacity style={[styles.tab, styles.activeTab]}>
                        <Ionicons name="grid-outline" size={24} color={colors.text} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.tab}>
                        <Ionicons name="videocam-outline" size={24} color={colors.textSecondary} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.tab}>
                        <Ionicons name="bookmark-outline" size={24} color={colors.textSecondary} />
                    </TouchableOpacity>
                </View>

                {/* Posts Grid */}
                <View style={styles.postsSection}>
                    <FlatList
                        data={userPosts}
                        renderItem={renderPost}
                        keyExtractor={(item) => item.id}
                        scrollEnabled={false}
                    />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: colors.cardBackground,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    menuButton: {
        padding: 4,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: colors.text,
    },
    settingsButton: {
        padding: 4,
    },
    profileSection: {
        backgroundColor: colors.cardBackground,
        paddingVertical: 24,
        paddingHorizontal: 16,
        alignItems: 'center',
        marginBottom: 8,
    },
    avatarContainer: {
        position: 'relative',
        marginBottom: 16,
    },
    avatar: {
        width: 120,
        height: 120,
        borderRadius: 60,
        borderWidth: 4,
        borderColor: colors.primary,
    },
    roleBadge: {
        position: 'absolute',
        bottom: 4,
        right: 4,
        backgroundColor: colors.cardBackground,
        borderRadius: 12,
    },
    displayName: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colors.text,
        marginBottom: 4,
    },
    role: {
        fontSize: 14,
        color: colors.textSecondary,
        textTransform: 'capitalize',
        marginBottom: 12,
    },
    bio: {
        fontSize: 15,
        color: colors.text,
        textAlign: 'center',
        lineHeight: 22,
        marginBottom: 24,
    },
    stats: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
    },
    statItem: {
        alignItems: 'center',
        paddingHorizontal: 20,
    },
    statNumber: {
        fontSize: 22,
        fontWeight: 'bold',
        color: colors.text,
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 13,
        color: colors.textSecondary,
    },
    statDivider: {
        width: 1,
        height: 40,
        backgroundColor: colors.border,
    },
    actionButtons: {
        flexDirection: 'row',
        width: '100%',
    },
    editButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.primary,
        paddingVertical: 12,
        borderRadius: 12,
        marginRight: 8,
    },
    editButtonText: {
        fontSize: 15,
        fontWeight: '600',
        color: '#fff',
        marginLeft: 8,
    },
    shareButton: {
        width: 48,
        height: 48,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 12,
    },
    tabContainer: {
        flexDirection: 'row',
        backgroundColor: colors.cardBackground,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    tab: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 12,
    },
    activeTab: {
        borderBottomWidth: 2,
        borderBottomColor: colors.text,
    },
    postsSection: {
        paddingTop: 8,
    },
});

export default ProfileScreen;
