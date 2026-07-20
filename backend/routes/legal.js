import express from 'express';
import LegalInformation from '../models/LegalInformation.js';
import { seedData } from '../data/seedData.js';

const router = express.Router();

// Seed database endpoint
router.post('/seed', async (req, res) => {
  try {
    // Optional: Clear existing seed data if requested
    if (req.body.clear) {
      await LegalInformation.deleteMany({});
    }

    const count = await LegalInformation.countDocuments();
    if (count > 0 && !req.body.force) {
      return res.json({ message: 'Database already seeded', count });
    }

    if (req.body.force) {
      await LegalInformation.deleteMany({});
    }

    const seeded = await LegalInformation.insertMany(seedData);
    res.status(201).json({ message: 'Seeded successfully', count: seeded.length });
  } catch (error) {
    res.status(500).json({ message: 'Failed to seed database', error: error.message });
  }
});

// Retrieve legal information (supports search & category filters)
router.get('/', async (req, res) => {
  try {
    const { category, search } = req.query;
    let query = {};

    if (category) {
      query.category = category;
    }

    if (search) {
      const searchRegex = new RegExp(search, 'i');
      
      // Look for matches in English title, description, OR any nested translations fields
      query.$or = [
        { title: searchRegex },
        { description: searchRegex },
        { "translations.hi.title": searchRegex },
        { "translations.hi.description": searchRegex },
        { "translations.ta.title": searchRegex },
        { "translations.ta.description": searchRegex },
        { "translations.te.title": searchRegex },
        { "translations.te.description": searchRegex },
        { "translations.ml.title": searchRegex },
        { "translations.ml.description": searchRegex },
        { "translations.kn.title": searchRegex },
        { "translations.kn.description": searchRegex },
        { "translations.bn.title": searchRegex },
        { "translations.bn.description": searchRegex },
        { "translations.mr.title": searchRegex },
        { "translations.mr.description": searchRegex }
      ];
    }

    const info = await LegalInformation.find(query);
    res.json(info);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving legal information', error: error.message });
  }
});

// Retrieve all categories
router.get('/categories', (req, res) => {
  res.json([
    'Women Rights',
    'Child Rights',
    'Labour Rights',
    'Consumer Rights',
    'Property Rights',
    'Cyber Crime Awareness'
  ]);
});

export default router;
