const http = require('http');
const fs = require('fs');

const tasksFile = 'tasks.json';
if (!fs.existsSync(tasksFile)) fs.writeFileSync(tasksFile, '[]');

const server = http.createServer((req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST');
    res.setHeader('Content-Type', 'application/json');

    if (req.method === 'GET') {
        res.end(fs.readFileSync(tasksFile));
    } else if (req.method === 'POST') {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', () => {
            const tasks = JSON.parse(fs.readFileSync(tasksFile));
            tasks.push(JSON.parse(body));
            fs.writeFileSync(tasksFile, JSON.stringify(tasks));
            res.end(JSON.stringify({ success: true }));
        });
    }
});

server.listen(5000, () => console.log('Server running at http://localhost:5000'));
