// api/status.js - Status endpoint
const { getStats } = require('./shared');

module.exports = (req, res) => {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Content-Type', 'application/json');
  
  // Handle preflight OPTIONS request
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }
  
  // Only allow GET requests
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }
  
  try {
    const stats = getStats();
    
    const status = {
      status: 'running',
      platform: 'vercel',
      timestamp: new Date().toISOString(),
      lastUpdate: stats.lastUpdate.toISOString(),
      updateCount: stats.updateCount,
      version: '1.0.0',
      endpoints: {
        xml: '/scoreboard.xml',
        update: '/update',
        status: '/status',
        health: '/health'
      }
    };
    
    res.status(200).json(status);
    
  } catch (error) {
    console.error('Error getting status:', error);
    res.status(500).json({ 
      status: 'error',
      error: error.message,
      timestamp: new Date().toISOString()
    });
  }
};