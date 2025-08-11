import express from 'express';
import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';
dotenv.config();
import userRouter from './routes/user.route';
import productRouter from './routes/product.route';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import bodyParser from 'body-parser';

const prisma = new PrismaClient();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json())
app.use(express.static("public"))
app.use(cookieParser())

// Body parsing moved to route level for better control
app.use(express.json({ limit: '300kb' }))
app.use(express.urlencoded({ extended: true, limit: '300kb' }))

app.use(cors({
  origin: process.env.Frontend_URL || 'http://localhost:3000',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));

app.use('/api', userRouter);
app.use('/api/products', productRouter);

// Example route
app.get('/', async (req, res) => {
  try {
    res.json("Hello prisma postgreSQL");
  } catch (error) {
    res.status(500).json({ error: "Database error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});