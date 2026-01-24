const admin = require('../firebase-admin');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const authenticateUser = async (req, res, next) => {
  // Public endpoints
  if (req.path === '/api/health' || req.path === '/api/firebase-status') {
    return next();
  }
  
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader) {
      return res.status(401).json({ 
        error: 'Authorization header required',
        example: 'Authorization: Bearer <firebase-token>'
      });
    }
    
    if (!authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ 
        error: 'Invalid authorization format',
        example: 'Bearer eyJhbGciOiJSUzI1NiIsImtpZCI6Ij...'
      });
    }
    
    const token = authHeader.substring(7);
    
    // For development, accept "dev" token
    if (token === 'dev') {
      console.log('🔧 Development token detected');
      
      const devUID = 'dev-user-001';
      let user = await prisma.user.findUnique({
        where: { firebaseUID: devUID }
      });
      
      if (!user) {
        user = await prisma.user.create({
          data: {
            firebaseUID: devUID,
            email: 'dev@faithconnect.app',
            displayName: 'Development User',
            username: 'devuser'
          }
        });
        console.log(`✅ Created dev user: ${user.email}`);
      }
      
      req.user = user;
      req.firebaseUID = devUID;
      req.isDevMode = true;
      return next();
    }
    
    // Verify real Firebase token
    console.log('🔐 Verifying Firebase token...');
    const decodedToken = await admin.auth().verifyIdToken(token);
    const firebaseUID = decodedToken.uid;
    
    console.log(`✅ Firebase UID: ${firebaseUID}`);
    console.log(`📧 Email: ${decodedToken.email || 'No email'}`);
    
    // Find or create user in SQLite
    let user = await prisma.user.findUnique({
      where: { firebaseUID }
    });
    
    if (!user) {
      console.log(`👤 Creating new user for Firebase UID: ${firebaseUID}`);
      
      user = await prisma.user.create({
        data: {
          firebaseUID,
          email: decodedToken.email || `${firebaseUID}@faithconnect.app`,
          displayName: decodedToken.name || 
                      decodedToken.email?.split('@')[0] || 
                      `User_${firebaseUID.substring(0, 6)}`,
          username: decodedToken.email?.split('@')[0] || 
                    `user_${firebaseUID.substring(0, 8)}`,
          avatarUrl: decodedToken.picture
        }
      });
      
      console.log(`✅ User created: ${user.email} (ID: ${user.id})`);
    } else {
      console.log(`✅ User found: ${user.email} (ID: ${user.id})`);
    }
    
    // Update user info if needed
    if (decodedToken.email && decodedToken.email !== user.email) {
      await prisma.user.update({
        where: { id: user.id },
        data: { email: decodedToken.email }
      });
    }
    
    req.user = user;
    req.firebaseUID = firebaseUID;
    req.isDevMode = false;
    
    next();
    
  } catch (error) {
    console.error('❌ Authentication error:', error.message);
    
    if (error.code === 'auth/id-token-expired') {
      return res.status(401).json({ 
        error: 'Token expired',
        solution: 'Get a fresh token from Firebase Auth'
      });
    }
    
    if (error.code === 'auth/argument-error') {
      return res.status(401).json({ 
        error: 'Invalid token',
        solution: 'Check your Firebase configuration'
      });
    }
    
    res.status(500).json({ 
      error: 'Authentication failed',
      details: error.message 
    });
  }
};

module.exports = { authenticateUser };
