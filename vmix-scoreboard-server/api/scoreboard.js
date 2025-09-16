// api/scoreboard.js - XML endpoint for vMix
const { getLatestXML } = require('./shared');

module.exports = (req, res) => {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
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
    const xml = getLatestXML();
    
    // Set XML response headers
    res.setHeader('Content-Type', 'application/xml');
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
    
    res.status(200).send(xml);
    
    // Log the request (optional)
    console.log(`[${new Date().toLocaleTimeString()}] XML served to vMix`);
    
  } catch (error) {
    console.error('Error serving XML:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};