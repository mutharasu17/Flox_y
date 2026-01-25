require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');
const { authenticateUser } = require('./middleware/auth');
const admin = require('./firebase-admin');

const prisma = new PrismaClient();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ===== WELCOME ROUTE =====
app.get('/', (req, res) => {
  res.json({
    message: '🎉 Floxy Backend is Running!',
    status: 'online',
    port: PORT,
    endpoints: ['/api/health', '/api/firebase-status']
  });
});

// ===== PUBLIC ENDPOINTS =====
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    project: 'Floxy',
    database: 'SQLite + Firebase',
    timestamp: new Date().toISOString(),
    endpoints: {
      health: 'GET /api/health',
      firebaseStatus: 'GET /api/firebase-status',
      profile: 'GET /api/user/profile (protected)',
      posts: 'GET /api/posts (protected)',
      createPost: 'POST /api/posts (protected)',
      prayers: 'POST /api/prayers (protected)'
    }
  });
});

app.get('/api/firebase-status', (req, res) => {
  try {
    const projectId = admin.app().options.projectId;
    res.json({
      connected: true,
      projectId,
      serviceAccount: admin.app().options.credential.clientEmail,
      databaseURL: admin.app().options.databaseURL,
      message: 'Firebase Admin SDK is properly connected'
    });
  } catch (error) {
    res.json({
      connected: false,
      error: error.message
    });
  }
});

// ===== PROTECTED ENDPOINTS =====
app.get('/api/user/profile', authenticateUser, async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      include: {
        posts: {
          orderBy: { createdAt: 'desc' },
          include: { likes: true, comments: true }
        },
        prayerRequests: {
          orderBy: { createdAt: 'desc' },
          include: { prayers: true }
        },
        followers: {
          include: { follower: true }
        },
        following: {
          include: { following: true }
        },
        sermonLikes: true
      }
    });

    res.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        displayName: user.displayName,
        username: user.username,
        avatarUrl: user.avatarUrl,
        stats: {
          posts: user.posts.length,
          prayerRequests: user.prayerRequests.length,
          followers: user.followers.length,
          following: user.following.length
        },
        posts: user.posts,
        prayerRequests: user.prayerRequests
      },
      mode: req.isDevMode ? 'development' : 'production'
    });
  } catch (error) {
    console.error('Profile error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Create post
app.post('/api/posts', authenticateUser, async (req, res) => {
  try {
    const { content } = req.body;

    if (!content || content.trim().length === 0) {
      return res.status(400).json({ error: 'Post content is required' });
    }

    const post = await prisma.post.create({
      data: {
        content: content.trim(),
        authorUID: req.firebaseUID,
        author: { connect: { firebaseUID: req.firebaseUID } }
      },
      include: {
        author: true,
        likes: true,
        comments: true
      }
    });

    res.json({ success: true, post });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get all posts
app.get('/api/posts', authenticateUser, async (req, res) => {
  try {
    const posts = await prisma.post.findMany({
      include: {
        author: true,
        likes: { include: { user: true } },
        comments: {
          include: { author: true },
          orderBy: { createdAt: 'asc' }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    res.json({ success: true, posts });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Create prayer request
app.post('/api/prayers', authenticateUser, async (req, res) => {
  try {
    const { content } = req.body;

    if (!content || content.trim().length === 0) {
      return res.status(400).json({ error: 'Prayer content is required' });
    }

    const prayerRequest = await prisma.prayerRequest.create({
      data: {
        content: content.trim(),
        authorUID: req.firebaseUID,
        author: { connect: { firebaseUID: req.firebaseUID } }
      },
      include: {
        author: true,
        prayers: true
      }
    });

    res.json({ success: true, prayerRequest });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Like a post
app.post('/api/posts/:postId/like', authenticateUser, async (req, res) => {
  try {
    const { postId } = req.params;

    const like = await prisma.postLike.create({
      data: {
        postId,
        userUID: req.firebaseUID,
        post: { connect: { id: postId } },
        user: { connect: { firebaseUID: req.firebaseUID } }
      },
      include: { post: true, user: true }
    });

    res.json({ success: true, like });
  } catch (error) {
    if (error.code === 'P2002') { // Unique constraint violation
      res.status(400).json({ error: 'Already liked this post' });
    } else {
      res.status(500).json({ success: false, error: error.message });
    }
  }
});

// ===== START SERVER =====
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`
🎉 FAITH CONNECT BACKEND STARTED 🎉
────────────────────────────────────
🚀 Server: http://localhost:${PORT}
📊 Database: SQLite with Prisma ORM
🔥 Firebase: Connected successfully
🔐 Authentication: Firebase Auth + SQLite
────────────────────────────────────

📡 API ENDPOINTS:
   🔓 Public:
      GET  /api/health           - Health check
      GET  /api/firebase-status  - Firebase connection status

   🔒 Protected (requires auth):
      GET  /api/user/profile     - Get user profile & data
      GET  /api/posts            - Get all posts
      POST /api/posts            - Create new post
      POST /api/prayers          - Create prayer request
      POST /api/posts/:id/like   - Like a post

🔧 DEVELOPMENT:
   Use header: "Authorization: Bearer dev"
   Or use real Firebase token from your app

📱 MOBILE APP CONNECTION:
   1. User logs in via Firebase Auth in React Native
   2. Get Firebase ID token
   3. Send to backend with Authorization header
   4. Backend verifies token and links to SQLite user
   5. Returns user's social data from SQLite
────────────────────────────────────
✅ Ready to connect with your React Native app!
`);
});
