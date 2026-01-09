const http = require('http');
const fs = require('fs');
const path = require('path');

const indexPath = path.join(__dirname, 'index.html');

http.createServer((req, res) => {
    fs.readFile(indexPath, (err, data) => {
        if (err) {
            res.writeHead(500);
            return res.end('Error loading index.html');
        }

        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(data);
    });
}).listen(80, () => {
    console.log('Server running on http://localhost:80');
});