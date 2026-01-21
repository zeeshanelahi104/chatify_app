import express from 'express';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.route.js';
import messageRoutes from './routes/message.route.js';
import { connectDB } from './lib/db.js';
import { ENV } from './lib/env.js';
dotenv.config();
const app = express();
const port = ENV.PORT;
app.use(express.json()); // req.body parser

app.use('/api/auth', authRoutes);
app.use('/api/messages', messageRoutes);
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
  connectDB();
});