const fs = require('fs');
const path = require('path');

function cacheName() {
  const sw = fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8');
  const match = sw.match(/const CACHE = '([^']+)'/);
  if (!match) throw new Error('CACHE not found in sw.js');
  return match[1];
}

module.exports = { cacheName };
