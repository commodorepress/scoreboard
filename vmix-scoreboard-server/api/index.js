// api/index.js - Main page for Vercel deployment
const { getStats } = require('./shared');

module.exports = (req, res) => {
  const stats = getStats();
  const host = req.headers.host;
  
  res.setHeader('Content-Type', 'text/html');
  res.status(200).send(`
    <html>
      <head>
        <title>vMix Scoreboard Server</title>
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <style>
          body { font-family: Arial, sans-serif; max-width: 800px; margin: 50px auto; padding: 20px; line-height: 1.6; }
          .status { color: green; font-weight: bold; }
          .endpoint { background: #f0f0f0; padding: 10px; border-radius: 5px; margin: 10px 0; font-family: monospace; }
          .section { margin: 30px 0; }
          .highlight { background: yellow; padding: 2px 4px; }
          ul { padding-left: 20px; }
        </style>
      </head>
      <body>
        <h1>🏈 vMix Scoreboard Server</h1>
        <h2>Status: <span class="status">Running on Vercel</span></h2>
        
        <div class="section">
          <h3>📡 Important URLs:</h3>
          <div class="endpoint">
            <strong>XML for vMix:</strong><br>
            https://${host}/scoreboard.xml
          </div>
          <div class="endpoint">
            <strong>Status Check:</strong><br>
            https://${host}/status
          </div>
        </div>
        
        <div class="section">
          <h3>🎯 vMix Setup Instructions:</h3>
          <ol>
            <li>In vMix, go to <strong>Add Input → More → Web Browser</strong></li>
            <li>Or use <strong>Data Source → HTTP</strong></li>
            <li>Enter this URL: <span class="highlight">https://${host}/scoreboard.xml</span></li>
            <li>Set refresh rate to <strong>1-2 seconds</strong></li>
            <li>Use field names like: HomeTeam, AwayTeam, HomeScore, etc.</li>
          </ol>
        </div>
        
        <div class="section">
          <h3>🌐 Google Sites Integration:</h3>
          <p>In your Google Sites scoreboard, update this line:</p>
          <div class="endpoint">
            const SERVER_URL = 'https://${host}';
          </div>
          <p>Then click "Test Server Connection" to verify it works!</p>
        </div>
        
        <div class="section">
          <h3>📊 Server Stats:</h3>
          <ul>
            <li>Deployment: Vercel Serverless</li>
            <li>Region: Global CDN</li>
            <li>Last Check: ${new Date().toLocaleString()}</li>
            <li>Version: 1.0.0</li>
          </ul>
        </div>
        
        <div class="section">
          <h3>🔗 Available Fields for vMix:</h3>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; font-size: 14px;">
            <div><strong>HomeTeam</strong> - Team name</div>
            <div><strong>AwayTeam</strong> - Team name</div>
            <div><strong>HomeScore</strong> - Score number</div>
            <div><strong>AwayScore</strong> - Score number</div>
            <div><strong>HomeTimeouts</strong> - Number (0-3)</div>
            <div><strong>AwayTimeouts</strong> - Number (0-3)</div>
            <div><strong>HomeTimeoutDashes</strong> - Visual (— — —)</div>
            <div><strong>AwayTimeoutDashes</strong> - Visual (— — —)</div>
            <div><strong>Quarter</strong> - 1st, 2nd, 3rd, 4th, OT</div>
            <div><strong>Clock</strong> - MM:SS format</div>
            <div><strong>Down</strong> - 1st, 2nd, 3rd, 4th</div>
            <div><strong>ToGo</strong> - Yards number</div>
            <div><strong>BallOn</strong> - Yard line</div>
            <div><strong>Possession</strong> - home/away</div>
            <div><strong>DownDistance</strong> - "1st & 10"</div>
            <div><strong>BallPosition</strong> - "Ball on 35"</div>
          </div>
        </div>
        
        <div class="section">
          <h3>✅ Test Your Setup:</h3>
          <p>1. <a href="/scoreboard.xml" target="_blank">View Current XML</a></p>
          <p>2. <a href="/status" target="_blank">Check Server Status</a></p>
          <p>3. Update your Google Sites scoreboard</p>
          <p>4. Test the connection and enable Auto-POST</p>
        </div>
        
        <div class="section" style="background: #e8f4f8; padding: 15px; border-radius: 8px;">
          <h3>🚀 Quick Start:</h3>
          <p><strong>Copy this URL for vMix:</strong></p>
          <div class="endpoint" style="background: white;">
            https://${host}/scoreboard.xml
          </div>
          <p><strong>Copy this for Google Sites code:</strong></p>
          <div class="endpoint" style="background: white;">
            const SERVER_URL = 'https://${host}';
          </div>
        </div>
      </body>
    </html>
  `);
};