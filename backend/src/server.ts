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
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Log all requests
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/prayers', prayerRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/sermons', sermonRoutes);

app.get('/', (req, res) => {
    res.json({
        message: 'FaithConnect API',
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
});
