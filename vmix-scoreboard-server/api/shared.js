// api/shared.js - Shared functions and data store for Vercel

// Simple in-memory store (Note: Vercel functions are stateless, 
// so this will reset between cold starts, but works for active sessions)
let latestXML = `<?xml version="1.0" encoding="UTF-8"?>
<scoreboard>
  <HomeTeam>HOME</HomeTeam>
  <AwayTeam>AWAY</AwayTeam>
  <HomeScore>0</HomeScore>
  <AwayScore>0</AwayScore>
  <HomeTimeouts>3</HomeTimeouts>
  <AwayTimeouts>3</AwayTimeouts>
  <HomeTimeoutDashes>— — —</HomeTimeoutDashes>
  <AwayTimeoutDashes>— — —</AwayTimeoutDashes>
  <Quarter>1st</Quarter>
  <Clock>12:00</Clock>
  <ClockSeconds>720</ClockSeconds>
  <Down>1st</Down>
  <ToGo>10</ToGo>
  <BallOn>35</BallOn>
  <Possession></Possession>
  <DownDistance>1st &amp; 10</DownDistance>
  <BallPosition>Ball on 35</BallPosition>
  <PossessionArrow></PossessionArrow>
  <HomeHasBall>false</HomeHasBall>
  <AwayHasBall>false</AwayHasBall>
  <LastUpdated>${new Date().toISOString()}</LastUpdated>
  <Timestamp>${new Date().toISOString()}</Timestamp>
</scoreboard>`;

let lastUpdateTime = new Date();
let updateCount = 0;

// Helper functions
function esc(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function formatTimeouts(count) {
  const dash = '—';
  const used = Math.max(0, 3 - count);
  const remaining = Math.max(0, count);
  return ' '.repeat(used) + dash.repeat(remaining) + ' '.repeat(used);
}

function formatClock(sec) {
  if (sec < 0) sec = 0;
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m + ':' + s.toString().padStart(2, '0');
}

function getOrdinalDown(down) {
  const ordinals = ['1st', '2nd', '3rd', '4th'];
  return ordinals[down - 1] || down.toString();
}

function getOrdinalQuarter(quarter) {
  if (quarter === 'OT') return 'OT';
  const ordinals = ['1st', '2nd', '3rd', '4th'];
  return ordinals[quarter - 1] || quarter + 'th';
}

function generateXMLFromData(data) {
  const xml = [];
  xml.push('<?xml version="1.0" encoding="UTF-8"?>');
  xml.push('<scoreboard>');
  
  // Basic team and score info
  xml.push(`  <HomeTeam>${esc(data.home?.name || 'HOME')}</HomeTeam>`);
  xml.push(`  <AwayTeam>${esc(data.away?.name || 'AWAY')}</AwayTeam>`);
  xml.push(`  <HomeScore>${data.home?.score || 0}</HomeScore>`);
  xml.push(`  <AwayScore>${data.away?.score || 0}</AwayScore>`);
  
  // Timeouts
  xml.push(`  <HomeTimeouts>${data.home?.timeouts || 3}</HomeTimeouts>`);
  xml.push(`  <AwayTimeouts>${data.away?.timeouts || 3}</AwayTimeouts>`);
  xml.push(`  <HomeTimeoutDashes>${esc(formatTimeouts(data.home?.timeouts || 3))}</HomeTimeoutDashes>`);
  xml.push(`  <AwayTimeoutDashes>${esc(formatTimeouts(data.away?.timeouts || 3))}</AwayTimeoutDashes>`);
  
  // Game state
  xml.push(`  <Quarter>${esc(getOrdinalQuarter(data.quarter || '1'))}</Quarter>`);
  xml.push(`  <Clock>${esc(formatClock(data.clockSeconds || 720))}</Clock>`);
  xml.push(`  <ClockSeconds>${data.clockSeconds || 720}</ClockSeconds>`);
  
  // Down and distance info
  xml.push(`  <Down>${esc(getOrdinalDown(data.down || 1))}</Down>`);
  xml.push(`  <ToGo>${data.togo || 10}</ToGo>`);
  xml.push(`  <BallOn>${data.ballOn || 35}</BallOn>`);
  
  // Possession
  xml.push(`  <Possession>${esc(data.possession || '')}</Possession>`);
  
  // Formatted strings
  const downDistance = `${getOrdinalDown(data.down || 1)} & ${data.togo || 10}`;
  const ballPosition = `Ball on ${data.ballOn || 35}`;
  xml.push(`  <DownDistance>${esc(downDistance)}</DownDistance>`);
  xml.push(`  <BallPosition>${esc(ballPosition)}</BallPosition>`);
  
  // Additional helpful fields
  xml.push(`  <PossessionArrow>${data.possession === 'home' ? '◄' : data.possession === 'away' ? '►' : ''}</PossessionArrow>`);
  xml.push(`  <HomeHasBall>${data.possession === 'home' ? 'true' : 'false'}</HomeHasBall>`);
  xml.push(`  <AwayHasBall>${data.possession === 'away' ? 'true' : 'false'}</AwayHasBall>`);
  
  // Metadata
  xml.push(`  <LastUpdated>${esc(data.lastUpdated || new Date().toISOString())}</LastUpdated>`);
  xml.push(`  <Timestamp>${esc(new Date().toISOString())}</Timestamp>`);
  
  xml.push('</scoreboard>');
  return xml.join('\n');
}

// Export functions and data
module.exports = {
  getLatestXML: () => latestXML,
  setLatestXML: (xml) => { latestXML = xml; },
  getStats: () => ({
    lastUpdate: lastUpdateTime,
    updateCount: updateCount
  }),
  updateStats: () => {
    lastUpdateTime = new Date();
    updateCount++;
  },
  generateXMLFromData,
  esc,
  formatTimeouts,
  formatClock,
  getOrdinalDown,
  getOrdinalQuarter
};