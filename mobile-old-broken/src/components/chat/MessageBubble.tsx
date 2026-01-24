import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Message } from '../../services/chat/chatService';
import Colors from '../../constants/Colors';
import Typography from '../../constants/Typography';
import Spacing from '../../constants/Spacing';

interface MessageBubbleProps {
    message: Message;
    isOwnMessage: boolean;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message, isOwnMessage }) => {
    const formatTime = (timestamp: any) => {
        if (!timestamp) return '';
        const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
        return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    };

    return (
        <View style={[styles.container, isOwnMessage && styles.ownMessageContainer]}>
            <View
                style={[
                    styles.bubble,
                    isOwnMessage ? styles.ownBubble : styles.otherBubble,
                ]}
            >
                {message.type === 'text' && message.text && (
                    <Text
                        style={[
                            styles.messageText,
                            isOwnMessage ? styles.ownMessageText : styles.otherMessageText,
                        ]}
                    >
                        {message.text}
                    </Text>
                )}
                <Text
                    style={[
                        styles.timestamp,
                        isOwnMessage ? styles.ownTimestamp : styles.otherTimestamp,
                    ]}
                >
                    {formatTime(message.createdAt)}
                </Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        marginVertical: Spacing.xs,
        paddingHorizontal: Spacing.md,
    },
    ownMessageContainer: {
        justifyContent: 'flex-end',
    },
    bubble: {
        maxWidth: '75%',
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        borderRadius: Spacing.borderRadius.large,
    },
    ownBubble: {
        backgroundColor: Colors.primary,
        borderBottomRightRadius: 4,
    },
    otherBubble: {
        backgroundColor: Colors.lightGray,
        borderBottomLeftRadius: 4,
    },
    messageText: {
        fontSize: Typography.fontSize.md,
        lineHeight: Typography.lineHeight.relaxed * Typography.fontSize.md,
    },
    ownMessageText: {
        color: Colors.white,
    },
    otherMessageText: {
        color: Colors.textPrimary,
    },
    timestamp: {
        fontSize: Typography.fontSize.xs,
        marginTop: Spacing.xs,
    },
    ownTimestamp: {
        color: Colors.white,
        opacity: 0.7,
        textAlign: 'right',
    },
    otherTimestamp: {
        color: Colors.textTertiary,
    },
});

export default MessageBubble;
