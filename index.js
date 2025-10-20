import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import authRoutes from './src/routes/authRoutes.js';
import userRoutes from './src/routes/userRoutes.js';
import pool from './src/config/db.js';

dotenv.config();
const app = express();

app.use(express.json());
app.use(cors({ origin: ['http://localhost:3000'], methods: ['GET', 'POST', 'PUT', 'DELETE'] }));
app.use(helmet());

// ✅ daftar route
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

// test endpoint root
app.get('/', (req, res) => {
  res.send('API berjalan ✅');
});

app.listen(process.env.PORT || 5000, () => {
  console.log('✅ Server running...');
});
