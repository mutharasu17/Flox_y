import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import userRoutes from './routes/users.js';
import prayerRoutes from './routes/prayers.js';
import messageRoutes from './routes/messages.js';
import sermonRoutes from './routes/sermons.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// Log all requests
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// Routes
app.get('/', (req, res) => {
    res.json({
        message: '🚀 Floxy TypeScript API is Running!',
        version: '2.0.0 (TS)',
        status: 'online',
        port: PORT,
        endpoints: {
            auth: '/api/auth',
            users: '/api/users',
            prayers: '/api/prayers',
            messages: '/api/messages',
            sermons: '/api/sermons'
        }
    });
});

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/prayers', prayerRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/sermons', sermonRoutes);

app.get('/', (req, res) => {
    res.json({
        message: 'Floxy API',
        status: 'running',
        endpoints: {
            health: 'GET /health',
            docs: 'Coming soon'
        }
    });
});

app.get('/health', (req, res) => {
    res.json({ status: 'healthy' });
});

app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
}).on('error', (err: any) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`❌ Port ${PORT} is already in use`);
        console.log(`💡 Try killing the process: lsof -ti:${PORT} | xargs kill -9`);
        console.log(`💡 Or use a different port: PORT=5002 npm start`);
    } else {
        console.error('❌ Server error:', err);
    }
});
