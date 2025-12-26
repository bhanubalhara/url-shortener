import express from 'express';
import Url from '../models/Url.js';

const router = express.Router();

// Create short URL
router.post('/shorten', async (req, res) => {
  try {
    const { originalUrl } = req.body;

    if (!originalUrl) {
      return res.status(400).json({ error: 'Original URL is required' });
    }

    // Validate URL format
    try {
      new URL(originalUrl);
    } catch (error) {
      return res.status(400).json({ error: 'Invalid URL format' });
    }

    // Check if URL already exists
    let url = await Url.findOne({ originalUrl });

    if (url) {
      return res.json({
        originalUrl: url.originalUrl,
        shortCode: url.shortCode,
        shortUrl: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/${url.shortCode}`,
        clicks: url.clicks
      });
    }

    // Create new short URL
    url = new Url({ originalUrl });
    await url.save();

    res.status(201).json({
      originalUrl: url.originalUrl,
      shortCode: url.shortCode,
      shortUrl: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/${url.shortCode}`,
      clicks: url.clicks
    });
  } catch (error) {
    console.error('Error creating short URL:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get all URLs (for stats/listing)
router.get('/', async (req, res) => {
  try {
    const urls = await Url.find().sort({ createdAt: -1 }).limit(100);
    res.json(urls.map(url => ({
      originalUrl: url.originalUrl,
      shortCode: url.shortCode,
      shortUrl: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/${url.shortCode}`,
      clicks: url.clicks,
      createdAt: url.createdAt
    })));
  } catch (error) {
    console.error('Error fetching URLs:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get URL by short code
router.get('/:shortCode', async (req, res) => {
  try {
    const { shortCode } = req.params;
    const url = await Url.findOne({ shortCode });

    if (!url) {
      return res.status(404).json({ error: 'URL not found' });
    }

    res.json({
      originalUrl: url.originalUrl,
      shortCode: url.shortCode,
      shortUrl: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/${url.shortCode}`,
      clicks: url.clicks
    });
  } catch (error) {
    console.error('Error fetching URL:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Redirect to original URL
router.get('/:shortCode/redirect', async (req, res) => {
  try {
    const { shortCode } = req.params;
    const url = await Url.findOne({ shortCode });

    if (!url) {
      return res.status(404).json({ error: 'URL not found' });
    }

    // Increment click count
    url.clicks += 1;
    await url.save();

    res.redirect(url.originalUrl);
  } catch (error) {
    console.error('Error redirecting:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;

