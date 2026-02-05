import express from 'express';
import cookieParser from "cookie-parser";
import cors from "cors";

import authRoutes from './routes/auth.route.js';
import messageRoutes from './routes/message.route.js';
import { connectDB } from './lib/db.js';
import { ENV } from './lib/env.js';
const port = ENV.PORT;
const app = express();
app.use(cookieParser());
app.use(express.json({ limit: "5mb" })); // req.body parser
app.use(cors({ origin: ENV.CLIENT_URL, credentials: true }));

app.use('/api/auth', authRoutes);
app.use('/api/messages', messageRoutes);
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
  connectDB();
});