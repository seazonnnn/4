const express = require('express');
const db = require('../database');

const router = express.Router();

// Search suggestions endpoint
router.get('/suggestions', (req, res) => {
  try {
    const { q } = req.query;
    
    if (!q || q.length < 1) {
      return res.json({ suggestions: [] });
    }

    // Search for resources that match the query
    const query = `
      SELECT name, slug, type, logo, images
      FROM plugins 
      WHERE name LIKE ? OR description LIKE ?
      ORDER BY downloads DESC
      LIMIT 8
    `;
    
    const searchTerm = `%${q}%`;
    const suggestions = db.all(query, [searchTerm, searchTerm]);
    
    // Parse images and format suggestions
    const formattedSuggestions = suggestions.map(item => ({
      ...item,
      images: item.images ? JSON.parse(item.images) : [],
      path: item.type === 'mod' ? 'mods' : item.type === 'texturepack' ? 'texturepacks' : 'plugins'
    }));

    res.json({ suggestions: formattedSuggestions });
  } catch (error) {
    console.error('Search suggestions error:', error);
    res.status(500).json({ error: 'Failed to fetch suggestions' });
  }
});

// Get total statistics
router.get('/stats', (req, res) => {
  try {
    // Get total resources count
    const totalResources = db.get('SELECT COUNT(*) as count FROM plugins');
    
    // Get total downloads (sum of all downloads)
    const totalDownloads = db.get('SELECT SUM(downloads) as total FROM plugins');
    
    // Get total views (sum of all views)
    const totalViews = db.get('SELECT SUM(views) as total FROM plugins');
    
    // Get total users
    const totalUsers = db.get('SELECT COUNT(*) as count FROM users');

    res.json({
      totalResources: totalResources?.count || 0,
      totalDownloads: totalDownloads?.total || 0,
      totalViews: totalViews?.total || 0,
      totalUsers: totalUsers?.count || 0
    });
  } catch (error) {
    console.error('Stats error:', error);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

module.exports = router;