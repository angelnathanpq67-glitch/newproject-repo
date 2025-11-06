import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import menuRoutes from './routes/menu';
import orderRoutes from './routes/orders';
import dealRoutes from './routes/deals';
import { seedDatabase } from './seed';



dotenv.config({ path: '.env.local' });

const app = express();
const PORT = process.env.PORT || 3001;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/manna_restaurant';

// enable cors for frontend
app.use(cors({
  origin: 'http://localhost:3000', // frontend URL
  credentials: true,
}));

// middleware
app.use(cors());
app.use(express.json({ limit: '50mb' })); // Increase limit for base64 images

// FIX: In modern versions of Mongoose, the options object is often not required.
// Removing the empty object to resolve a likely type overload issue.
// mongodb connection
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('MongoDB connected successfully.');
    seedDatabase(); // Seed the database with initial data
  })
  .catch(err => console.error('MongoDB connection error:', err));


// routes
app.use('/api/menu', menuRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/deals', dealRoutes);


// test endpoints
app.get('/', (req, res) => {
    res.send('The Manna Restaurant Backend is running.');
});


// start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});