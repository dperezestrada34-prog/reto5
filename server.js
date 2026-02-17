const http = require('http');

const metrics = () => `flake_rate 0.08\n`;

http.createServer((req, res) => {
  if (req.url === '/metrics') {
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.end(metrics());
  } else {
    res.writeHead(404);
    res.end();
  }
}).listen(8080);

console.log('Metrics server running on port 8080');
