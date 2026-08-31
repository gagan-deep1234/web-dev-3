const http = require('http');
const port = 3000;

const server = http.createServer((req, res) => {    
    console.log("Request received:", req.method, req.url);
    res.setHeader('Content-Type', 'text/html');
    if (req.url === '/' && req.method === 'GET') {
        res.statusCode = 200;
        res.end('<h1>ab hunge kamyaab</h1>');
    }else if (req.url === '/about' && req.method === 'GET') {
        res.statusCode = 200;
        res.end('<h1>Ab lgegi job</h1>');
    }else if (req.url === '/contact' && req.method === 'GET') {
        res.statusCode = 200;
        res.end('<h1>Contact Page</h1>');
    }else {
        res.statusCode = 404;
        res.end('<h1>tumhari job nhi lgi</h1>');
    }

});

server.listen(port, () => {
    console.log(`Server running at http://localhost:${port}/`);
});
