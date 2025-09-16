// api/update.js - Update endpoint for scoreboard data
const { setLatestXML, updateStats, generateXMLFromData } = require('./shared');

module.exports = (req, res) => {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Content-Type', 'application/json');
  
  // Handle preflight OPTIONS request
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }
  
  // Only allow POST requests
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }
  
  try {
    // Parse request body
    const data = req.body;
    
    if (!data) {
      res.status(400).json({ 
        success: false, 
        error: 'No data provided' 
      });
      return;
    }
    
    // Generate XML from received data
    const newXML = generateXMLFromData(data);
    setLatestXML(newXML);
    updateStats();
    
    // Log the update
    console.log(`[${new Date().toLocaleTimeString()}] Scoreboard updated from Google Sites`);
    
    // Send success response
    res.status(200).json({ 
      success: true, 
      timestamp: new Date().toISOString(),
      message: 'Scoreboard updated successfully'
    });
    
  } catch (error) {
    console.error('Error updating scoreboard:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message,
      timestamp: new Date().toISOString()
    });
  }
};