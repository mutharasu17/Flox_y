import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useApp } from '../context/AppContext';
import { formatTimestamp, colors } from '../utils/helpers';

const MessageBubble = ({ message, isOwnMessage }) => {
    const { getUserById } = useApp();
    const sender = getUserById(message.senderId);

    return (
        <View
            style={[
                styles.container,
                isOwnMessage ? styles.ownMessage : styles.otherMessage,
            ]}
        >
            <View
                style={[
                    styles.bubble,
                    isOwnMessage ? styles.ownBubble : styles.otherBubble,
                ]}
            >
                <Text
                    style={[
                        styles.messageText,
                        isOwnMessage ? styles.ownText : styles.otherText,
                    ]}
                >
                    {message.content}
                </Text>
            </View>
            <View style={[styles.metaContainer, isOwnMessage && styles.ownMeta]}>
                <Text style={styles.timestamp}>
                    {formatTimestamp(message.timestamp)}
                </Text>
                {isOwnMessage && message.read && (
                    <Text style={styles.readReceipt}>✓✓</Text>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginVertical: 4,
        paddingHorizontal: 16,
    },
    ownMessage: {
        alignItems: 'flex-end',
    },
    otherMessage: {
        alignItems: 'flex-start',
    },
    bubble: {
        maxWidth: '75%',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 20,
    },
    ownBubble: {
        backgroundColor: colors.primary,
        borderBottomRightRadius: 4,
    },
    otherBubble: {
        backgroundColor: colors.background,
        borderBottomLeftRadius: 4,
    },
    messageText: {
        fontSize: 15,
        lineHeight: 20,
    },
    ownText: {
        color: '#fff',
    },
    otherText: {
        color: colors.text,
    },
    metaContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
        paddingHorizontal: 8,
    },
    ownMeta: {
        flexDirection: 'row-reverse',
    },
    timestamp: {
        fontSize: 11,
        color: colors.textSecondary,
    },
    readReceipt: {
        fontSize: 11,
        color: colors.primary,
        marginLeft: 4,
    },
});

export default MessageBubble;
