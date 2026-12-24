import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import portfolioRouter from './routes/portfolio.js';
import enquiriesRouter from './routes/enquiries.js';
import { Project, PortfolioContent } from './models/Portfolio.js';
import { seedProjects, seedPortfolioContent } from './seed/portfolioData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const app = express();
const PORT = Number(process.env.PORT) || 5001;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/saiyam_portfolio';

app.use(cors());
app.use(express.json({ limit: '1mb' }));

/**
 * Idempotently seeds MongoDB with canonical portfolio data if empty.
 */
async function ensureSeedData() {
  await Promise.all(
    seedProjects.map((project) =>
      Project.findOneAndUpdate({ slug: project.slug }, { $set: project }, { upsert: true, new: true })
    )
  );
  await PortfolioContent.findOneAndUpdate(
    { key: 'main' },
    { $set: seedPortfolioContent },
    { upsert: true, new: true }
  );
  console.log(`Synced ${seedProjects.length} portfolio projects to MongoDB.`);
}

app.get('/api/health', (_req, res) => {
  const dbConnected = mongoose.connection.readyState === 1;
  res.json({
    ok: true,
    db: dbConnected ? 'connected' : 'disconnected',
    uptime: Math.round(process.uptime()),
  });
});

app.use('/api/portfolio', portfolioRouter);
app.use('/api/enquiries', enquiriesRouter);

// Serve built Vite client in production
if (process.env.NODE_ENV === 'production') {
  const distPath = path.resolve(rootDir, 'frontend', 'dist');
  app.use(express.static(distPath));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

async function start() {
  try {
    await mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 4000 });
    console.log('Connected to MongoDB:', MONGO_URI);
    await ensureSeedData();
  } catch (err) {
    console.warn('MongoDB unavailable at startup, running with fallback data:', err.message);
  }

  app.listen(PORT, () => {
    console.log(`MERN API server listening on http://localhost:${PORT}`);
  });
}

start();
