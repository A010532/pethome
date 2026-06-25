import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import authRoutes from './routes/auth.js';
import petRoutes from './routes/pets.js';
import applicationRoutes from './routes/applications.js';
import userRoutes from './routes/users.js';
import seedRoutes from './routes/seed.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Load .env from project root
const envPath = path.resolve(__dirname, '../.env');
dotenv.config({ path: envPath });

const app = express();
const PORT = 5001;

app.use(cors({
  origin: true,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Client-Info', 'Apikey'],
}));

app.use(express.json());

// Seed endpoint
app.use('/api/seed', seedRoutes);

// Auth routes
app.use('/api/auth', authRoutes);

// Pet routes
app.use('/api/pets', petRoutes);

// Application routes
app.use('/api/applications', applicationRoutes);

// User routes
app.use('/api/users', userRoutes);

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
