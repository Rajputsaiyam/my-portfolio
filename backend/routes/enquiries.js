import express from 'express';
import mongoose from 'mongoose';
import Enquiry from '../models/Enquiry.js';

const router = express.Router();

function requireAdmin(req, res, next) {
  const expectedKey = process.env.ADMIN_KEY || 'saiyam-admin-2026';
  const providedKey = req.headers['x-admin-key'];
  if (!providedKey || providedKey !== expectedKey) {
    return res.status(401).json({ error: 'Unauthorized: invalid admin key' });
  }
  return next();
}

/**
 * POST /api/enquiries
 * Validates and persists a client project enquiry in MongoDB.
 */
router.post('/', async (req, res) => {
  try {
    const { name, contact, type, budget, timeline, brief } = req.body || {};

    if (!name?.trim() || !contact?.trim() || !brief?.trim()) {
      return res.status(400).json({
        error: 'Please add your name, a contact, and a line about the project.',
        fields: {
          name: !name?.trim(),
          contact: !contact?.trim(),
          brief: !brief?.trim(),
        },
      });
    }

    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        error: 'Database is currently offline. Please use WhatsApp or email directly.',
      });
    }

    const enquiry = await Enquiry.create({
      name: name.trim(),
      contact: contact.trim(),
      type: (type || 'SaaS MVP').trim(),
      budget: (budget || '').trim(),
      timeline: (timeline || '').trim(),
      brief: brief.trim(),
    });

    return res.status(201).json({
      message: 'Enquiry saved successfully.',
      enquiry: {
        id: enquiry._id,
        name: enquiry.name,
        type: enquiry.type,
        status: enquiry.status,
        createdAt: enquiry.createdAt,
      },
    });
  } catch (err) {
    if (err.name === 'ValidationError') {
      const firstMsg = Object.values(err.errors)[0]?.message || 'Invalid enquiry input';
      return res.status(400).json({ error: firstMsg });
    }
    console.error('Error creating enquiry:', err.message);
    return res.status(500).json({ error: 'Failed to save enquiry' });
  }
});

/**
 * GET /api/enquiries
 * Lists saved enquiries for the admin drawer.
 */
router.get('/', requireAdmin, async (_req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 }).limit(100).lean();
    return res.json({ enquiries });
  } catch (err) {
    console.error('Error listing enquiries:', err.message);
    return res.status(500).json({ error: 'Failed to load enquiries' });
  }
});

/**
 * PATCH /api/enquiries/:id
 * Updates enquiry status (new | reviewed | replied | archived).
 */
router.patch('/:id', requireAdmin, async (req, res) => {
  try {
    const { status } = req.body || {};
    if (!['new', 'reviewed', 'replied', 'archived'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status value' });
    }

    const updated = await Enquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    ).lean();

    if (!updated) {
      return res.status(404).json({ error: 'Enquiry not found' });
    }

    return res.json({ enquiry: updated });
  } catch (err) {
    console.error('Error updating enquiry:', err.message);
    return res.status(500).json({ error: 'Failed to update enquiry' });
  }
});

export default router;
