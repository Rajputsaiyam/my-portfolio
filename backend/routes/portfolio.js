import express from 'express';
import mongoose from 'mongoose';
import { Project, PortfolioContent } from '../models/Portfolio.js';
import { seedProjects, seedPortfolioContent } from '../seed/portfolioData.js';

const router = express.Router();

/**
 * GET /api/portfolio
 * Returns projects and structured portfolio sections from MongoDB,
 * falling back to canonical seed data if DB is temporarily unavailable.
 */
router.get('/', async (_req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.json({
        source: 'fallback',
        projects: seedProjects,
        content: seedPortfolioContent,
      });
    }

    const [projects, content] = await Promise.all([
      Project.find().sort({ order: 1 }).lean(),
      PortfolioContent.findOne({ key: 'main' }).lean(),
    ]);

    return res.json({
      source: 'mongodb',
      projects: projects.length ? projects : seedProjects,
      content: content || seedPortfolioContent,
    });
  } catch (err) {
    console.error('Error fetching portfolio:', err.message);
    return res.status(500).json({ error: 'Failed to load portfolio data' });
  }
});

export default router;
