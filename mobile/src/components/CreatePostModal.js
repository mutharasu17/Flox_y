import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Modal,
    StyleSheet,
    SafeAreaView,
    Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { colors } from '../utils/helpers';

const CreatePostModal = ({ visible, onClose }) => {
    const { user, createPost } = useApp();
    const [postText, setPostText] = useState('');

    const handlePost = () => {
        if (postText.trim()) {
            createPost(postText);
            setPostText('');
            onClose();
        }
    };

    return (
        <Modal
            visible={visible}
            animationType="slide"
            transparent={false}
            onRequestClose={onClose}
        >
            <SafeAreaView style={styles.container}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                        <Ionicons name="close" size={28} color={colors.text} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Create Post</Text>
                    <TouchableOpacity
                        style={[
                            styles.postButton,
                            !postText.trim() && styles.postButtonDisabled,
                        ]}
                        onPress={handlePost}
                        disabled={!postText.trim()}
                    >
                        <Text
                            style={[
                                styles.postButtonText,
                                !postText.trim() && styles.postButtonTextDisabled,
                            ]}
                        >
                            Post
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* Content */}
                <View style={styles.content}>
                    <View style={styles.userInfo}>
                        <Image
                            source={{ uri: user.profileImage }}
                            style={styles.avatar}
                        />
                        <View>
                            <Text style={styles.userName}>{user.displayName}</Text>
                            <Text style={styles.userRole}>{user.role}</Text>
                        </View>
                    </View>

                    <TextInput
                        style={styles.input}
                        placeholder="What's on your mind?"
                        placeholderTextColor={colors.textSecondary}
                        multiline
                        value={postText}
                        onChangeText={setPostText}
                        autoFocus
                        maxLength={500}
                    />

                    <Text style={styles.charCount}>
                        {postText.length}/500
                    </Text>
                </View>

                {/* Media Options */}
                <View style={styles.mediaOptions}>
                    <TouchableOpacity style={styles.mediaButton}>
                        <Ionicons name="image-outline" size={24} color={colors.primary} />
                        <Text style={styles.mediaButtonText}>Photo</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.mediaButton}>
                        <Ionicons name="videocam-outline" size={24} color={colors.primary} />
                        <Text style={styles.mediaButtonText}>Video</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.mediaButton}>
                        <Ionicons name="location-outline" size={24} color={colors.primary} />
                        <Text style={styles.mediaButtonText}>Location</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.mediaButton}>
                        <Ionicons name="pricetag-outline" size={24} color={colors.primary} />
                        <Text style={styles.mediaButtonText}>Tag</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        </Modal>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.cardBackground,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    closeButton: {
        padding: 4,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: colors.text,
    },
    postButton: {
        paddingHorizontal: 20,
        paddingVertical: 8,
        backgroundColor: colors.primary,
        borderRadius: 20,
    },
    postButtonDisabled: {
        backgroundColor: colors.background,
    },
    postButtonText: {
        fontSize: 15,
        fontWeight: '600',
        color: '#fff',
    },
    postButtonTextDisabled: {
        color: colors.textSecondary,
    },
    content: {
        flex: 1,
        padding: 16,
    },
    userInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        marginRight: 12,
    },
    userName: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text,
    },
    userRole: {
        fontSize: 13,
        color: colors.textSecondary,
        textTransform: 'capitalize',
    },
    input: {
        fontSize: 16,
        color: colors.text,
        lineHeight: 24,
        flex: 1,
        textAlignVertical: 'top',
    },
    charCount: {
        fontSize: 12,
        color: colors.textSecondary,
        textAlign: 'right',
        marginTop: 8,
    },
    mediaOptions: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingVertical: 16,
        paddingHorizontal: 16,
        borderTopWidth: 1,
        borderTopColor: colors.border,
    },
    mediaButton: {
        alignItems: 'center',
    },
    mediaButtonText: {
        fontSize: 12,
        color: colors.text,
        marginTop: 4,
    },
});

export default CreatePostModal;
