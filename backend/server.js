import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import './config/db.js';

import authRoutes from './routes/auth.js';
import analyticsRoutes from './routes/analytics.js';
import facultyRoutes from './routes/faculty.js';
import adminRoutes from './routes/admin.js';
import { attachUserFromToken } from './middleware/auth.js';

dotenv.config();

const app = express();

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser());
app.use(morgan('dev'));
app.use(attachUserFromToken);

app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'GMU Analytics API running' });
});

app.use('/api/auth', authRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/faculty', facultyRoutes);
app.use('/api/admin', adminRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

