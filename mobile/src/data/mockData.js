// Mock data for the social community app

export const users = [
    {
        id: 'user_001',
        username: 'RabbiAbrahamCohen',
        displayName: 'Rabbi Abraham Cohen',
        bio: 'Spiritual leader and teacher. Sharing wisdom and guidance for meaningful living.',
        profileImage: 'https://i.pravatar.cc/150?img=12',
        role: 'rabbi',
        followers: 1500,
        following: 200,
    },
    {
        id: 'user_002',
        username: 'SarahJohnson',
        displayName: 'Sarah Johnson',
        bio: 'Community member seeking spiritual growth and connection.',
        profileImage: 'https://i.pravatar.cc/150?img=45',
        role: 'member',
        followers: 320,
        following: 180,
    },
    {
        id: 'user_003',
        username: 'DavidMiller',
        displayName: 'David Miller',
        bio: 'Faith seeker and community volunteer.',
        profileImage: 'https://i.pravatar.cc/150?img=33',
        role: 'member',
        followers: 450,
        following: 210,
    },
    {
        id: 'user_004',
        username: 'PastorMichael',
        displayName: 'Pastor Michael',
        bio: 'Spreading love, hope, and faith through daily teachings.',
        profileImage: 'https://i.pravatar.cc/150?img=68',
        role: 'pastor',
        followers: 2100,
        following: 150,
    },
];

export const posts = [
    {
        id: 'post_001',
        userId: 'user_001',
        content: 'Today\'s reflection: In times of uncertainty, faith becomes our anchor. Remember that challenges are opportunities for growth. Let us support one another on this journey. 🙏',
        timestamp: '2024-01-22T10:30:00Z',
        likes: 145,
        comments: 23,
        shares: 8,
        isVideo: false,
        videoUrl: null,
        images: [],
        likedBy: [],
    },
    {
        id: 'post_002',
        userId: 'user_004',
        content: 'Join us this Sunday for a special sermon on "Finding Peace in Modern Times". All are welcome! 🕊️',
        timestamp: '2024-01-22T08:15:00Z',
        likes: 89,
        comments: 12,
        shares: 15,
        isVideo: true,
        videoUrl: 'https://example.com/video.mp4',
        thumbnail: 'https://picsum.photos/400/300',
        images: [],
        likedBy: [],
    },
    {
        id: 'post_003',
        userId: 'user_002',
        content: 'Grateful for this beautiful community. Your support means everything! ❤️',
        timestamp: '2024-01-21T18:45:00Z',
        likes: 67,
        comments: 8,
        shares: 2,
        isVideo: false,
        videoUrl: null,
        images: ['https://picsum.photos/400/400'],
        likedBy: [],
    },
    {
        id: 'post_004',
        userId: 'user_001',
        content: 'Weekly wisdom: "The best way to find yourself is to lose yourself in the service of others." - Mahatma Gandhi\n\nHow are you serving your community today?',
        timestamp: '2024-01-21T14:20:00Z',
        likes: 203,
        comments: 34,
        shares: 19,
        isVideo: false,
        videoUrl: null,
        images: [],
        likedBy: [],
    },
];

export const comments = [
    {
        id: 'comment_001',
        postId: 'post_001',
        userId: 'user_002',
        content: 'Thank you for this beautiful message, Rabbi! Exactly what I needed to hear today.',
        timestamp: '2024-01-22T11:00:00Z',
        likes: 12,
        replies: [
            {
                id: 'reply_001',
                userId: 'user_001',
                content: 'Blessings to you, Sarah! 🙏',
                timestamp: '2024-01-22T11:30:00Z',
                likes: 5,
            },
        ],
    },
    {
        id: 'comment_002',
        postId: 'post_001',
        userId: 'user_003',
        content: 'This resonates deeply. Thank you for sharing your wisdom.',
        timestamp: '2024-01-22T11:15:00Z',
        likes: 8,
        replies: [],
    },
];

export const conversations = [
    {
        id: 'conv_001',
        participants: ['user_001', 'user_003'],
        lastMessage: {
            id: 'msg_001',
            senderId: 'user_003',
            content: 'Hi, Rabbi! Can I ask you a question about tomorrow\'s study session?',
            timestamp: '2024-01-22T12:54:00Z',
            read: false,
        },
    },
    {
        id: 'conv_002',
        participants: ['user_002', 'user_003'],
        lastMessage: {
            id: 'msg_002',
            senderId: 'user_002',
            content: 'See you at the community event!',
            timestamp: '2024-01-22T10:20:00Z',
            read: true,
        },
    },
];

export const messages = {
    conv_001: [
        {
            id: 'msg_101',
            senderId: 'user_001',
            receiverId: 'user_003',
            content: 'Hello David! How can I help you today?',
            timestamp: '2024-01-22T09:00:00Z',
            read: true,
            type: 'text',
        },
        {
            id: 'msg_102',
            senderId: 'user_003',
            receiverId: 'user_001',
            content: 'Hi, Rabbi! Can I ask you a question about tomorrow\'s study session?',
            timestamp: '2024-01-22T12:54:00Z',
            read: false,
            type: 'text',
        },
    ],
    conv_002: [
        {
            id: 'msg_201',
            senderId: 'user_002',
            receiverId: 'user_003',
            content: 'Hey! Are you coming to the event?',
            timestamp: '2024-01-22T10:00:00Z',
            read: true,
            type: 'text',
        },
        {
            id: 'msg_202',
            senderId: 'user_003',
            receiverId: 'user_002',
            content: 'Yes, definitely!',
            timestamp: '2024-01-22T10:10:00Z',
            read: true,
            type: 'text',
        },
        {
            id: 'msg_203',
            senderId: 'user_002',
            receiverId: 'user_003',
            content: 'See you at the community event!',
            timestamp: '2024-01-22T10:20:00Z',
            read: true,
            type: 'text',
        },
    ],
};

// Current logged-in user
export const currentUser = users[0]; // Rabbi Abraham Cohen
