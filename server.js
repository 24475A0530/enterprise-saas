const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const PORT = 3000;
const FILE_PATH = path.join(__dirname, 'demo-ui.html');

const server = http.createServer((req, res) => {
  if (fs.existsSync(FILE_PATH)) {
    const html = fs.readFileSync(FILE_PATH, 'utf8');
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('demo-ui.html not found');
  }
});

server.listen(PORT, () => {
  console.log('==============================================================================');
  console.log('       OmniScale Enterprise SaaS Platform Server Active');
  console.log('==============================================================================');
  console.log(`\n  Local Server URL: http://localhost:${PORT}`);
  console.log('  Opening browser automatically...\n');
  console.log('  Press Ctrl + C in this CMD window to stop the server.');
  console.log('==============================================================================\n');

  // Open in default browser on Windows
  exec(`start http://localhost:${PORT}`);
});
