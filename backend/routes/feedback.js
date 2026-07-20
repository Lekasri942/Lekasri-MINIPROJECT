import express from 'express';
import Feedback from '../models/Feedback.js';

const router = express.Router();

// Post user feedback
router.post('/', async (req, res) => {
  try {
    const { userId, rating, comments } = req.body;

    if (!rating || !comments) {
      return res.status(400).json({ message: 'Rating and comments are required' });
    }

    const feedback = new Feedback({
      userId: userId || null,
      rating: Number(rating),
      comments,
    });

    await feedback.save();
    res.status(201).json({ message: 'Feedback submitted successfully', feedback });
  } catch (error) {
    res.status(500).json({ message: 'Failed to submit feedback', error: error.message });
  }
});

// Get all feedback (latest first)
router.get('/', async (req, res) => {
  try {
    const list = await Feedback.find().sort({ timestamp: -1 }).limit(10);
    res.json(list);
  } catch (error) {
    res.status(500).json({ message: 'Failed to retrieve feedback list', error: error.message });
  }
});

export default router;
