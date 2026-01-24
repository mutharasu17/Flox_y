import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { users, posts, comments, conversations, messages, currentUser } from '../data/mockData';

const AppContext = createContext();

export const useApp = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useApp must be used within AppProvider');
    }
    return context;
};

export const AppProvider = ({ children }) => {
    const [user, setUser] = useState(currentUser);
    const [allPosts, setAllPosts] = useState(posts);
    const [allComments, setAllComments] = useState(comments);
    const [allConversations, setAllConversations] = useState(conversations);
    const [allMessages, setAllMessages] = useState(messages);
    const [allUsers, setAllUsers] = useState(users);
    const [isAuthenticated, setIsAuthenticated] = useState(true);

    // Load data from AsyncStorage on mount
    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const storedPosts = await AsyncStorage.getItem('posts');
            if (storedPosts) {
                setAllPosts(JSON.parse(storedPosts));
            }
        } catch (error) {
            console.error('Error loading data:', error);
        }
    };

    const saveData = async (key, data) => {
        try {
            await AsyncStorage.setItem(key, JSON.stringify(data));
        } catch (error) {
            console.error('Error saving data:', error);
        }
    };

    // Post actions
    const likePost = (postId) => {
        setAllPosts((prevPosts) =>
            prevPosts.map((post) => {
                if (post.id === postId) {
                    const isLiked = post.likedBy?.includes(user.id);
                    return {
                        ...post,
                        likes: isLiked ? post.likes - 1 : post.likes + 1,
                        likedBy: isLiked
                            ? post.likedBy.filter((id) => id !== user.id)
                            : [...(post.likedBy || []), user.id],
                    };
                }
                return post;
            })
        );
    };

    const addComment = (postId, content) => {
        const newComment = {
            id: `comment_${Date.now()}`,
            postId,
            userId: user.id,
            content,
            timestamp: new Date().toISOString(),
            likes: 0,
            replies: [],
        };

        setAllComments((prev) => [...prev, newComment]);
        setAllPosts((prevPosts) =>
            prevPosts.map((post) =>
                post.id === postId ? { ...post, comments: post.comments + 1 } : post
            )
        );
    };

    const addReply = (commentId, content) => {
        const newReply = {
            id: `reply_${Date.now()}`,
            userId: user.id,
            content,
            timestamp: new Date().toISOString(),
            likes: 0,
        };

        setAllComments((prevComments) =>
            prevComments.map((comment) =>
                comment.id === commentId
                    ? { ...comment, replies: [...comment.replies, newReply] }
                    : comment
            )
        );
    };

    const createPost = (content, isVideo = false, images = []) => {
        const newPost = {
            id: `post_${Date.now()}`,
            userId: user.id,
            content,
            timestamp: new Date().toISOString(),
            likes: 0,
            comments: 0,
            shares: 0,
            isVideo,
            videoUrl: null,
            images,
            likedBy: [],
        };

        setAllPosts((prev) => [newPost, ...prev]);
        saveData('posts', [newPost, ...allPosts]);
    };

    // Message actions
    const sendMessage = (conversationId, receiverId, content) => {
        const newMessage = {
            id: `msg_${Date.now()}`,
            senderId: user.id,
            receiverId,
            content,
            timestamp: new Date().toISOString(),
            read: false,
            type: 'text',
        };

        setAllMessages((prev) => ({
            ...prev,
            [conversationId]: [...(prev[conversationId] || []), newMessage],
        }));

        // Update conversation last message
        setAllConversations((prev) =>
            prev.map((conv) =>
                conv.id === conversationId
                    ? { ...conv, lastMessage: newMessage }
                    : conv
            )
        );
    };

    const markAsRead = (conversationId) => {
        setAllMessages((prev) => ({
            ...prev,
            [conversationId]: prev[conversationId]?.map((msg) =>
                msg.receiverId === user.id ? { ...msg, read: true } : msg
            ),
        }));
    };

    // User actions
    const getUserById = (userId) => {
        return allUsers.find((u) => u.id === userId);
    };

    const login = (username, password) => {
        // Mock login - in real app, this would call an API
        const foundUser = allUsers.find((u) => u.username === username);
        if (foundUser) {
            setUser(foundUser);
            setIsAuthenticated(true);
            return true;
        }
        return false;
    };

    const logout = () => {
        setUser(null);
        setIsAuthenticated(false);
    };

    const value = {
        user,
        isAuthenticated,
        allPosts,
        allComments,
        allConversations,
        allMessages,
        allUsers,
        likePost,
        addComment,
        addReply,
        createPost,
        sendMessage,
        markAsRead,
        getUserById,
        login,
        logout,
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
