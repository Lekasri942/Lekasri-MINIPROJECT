import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import legalRoutes from './routes/legal.js';
import assistantRoutes from './routes/assistant.js';
import feedbackRoutes from './routes/feedback.js';
import LegalInformation from './models/LegalInformation.js';
import { seedData } from './data/seedData.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/legal_assistant';

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/legal', legalRoutes);
app.use('/api/assistant', assistantRoutes);
app.use('/api/feedback', feedbackRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({
    status: 'online',
    message: 'Multilingual Legal Awareness Digital Assistant API is running',
    version: '1.0.0',
  });
});

// Connect to MongoDB and start server
mongoose
  .connect(MONGODB_URI)
  .then(async () => {
    console.log('Successfully connected to MongoDB.');

    // Auto-seed database if empty
    try {
      const count = await LegalInformation.countDocuments();
      if (count === 0) {
        console.log('Legal database empty. Automatic seeding starting...');
        await LegalInformation.insertMany(seedData);
        console.log('Seeded database with default legal rights successfully!');
      } else {
        console.log(`Legal database has ${count} existing articles. Skipping auto-seed.`);
      }
    } catch (err) {
      console.error('Failed to run automatic DB seeding:', err.message);
    }

    app.listen(PORT, () => {
      console.log(`Backend server is running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Database connection error:', err);
    process.exit(1);
  });
