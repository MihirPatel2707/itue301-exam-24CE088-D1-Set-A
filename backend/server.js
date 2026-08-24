import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import authRouter from './routes/auth.js';
import restaurantRouter from './routes/restaurants.js';
import orderRouter from './routes/orders.js';
import { requestLogger } from './middleware/requestLogger.js';
import { authGuard } from './middleware/authGuard.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use(requestLogger);
app.get('/health', (req, res) => res.json({ success: true, message: 'QuickBite API is running' }));
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/restaurants', restaurantRouter);
app.use('/api/v1/orders', authGuard, orderRouter);
app.use(errorHandler);

const port = process.env.PORT || 5000;
async function startServer() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/quickbite');
    console.log('MongoDB connected');
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`);
  }
  app.listen(port, () => console.log(`QuickBite API listening on port ${port}`));
}
startServer();
