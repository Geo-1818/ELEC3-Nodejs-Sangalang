
const http = require("http");

const server = http.createServer((req, res) => {
    res.setHeader("Content-Type", "text/html; charset=utf-8");

    if (req.url === "/" && req.method === "GET") {
        res.statusCode = 200;
        res.end(`
            <h1>Home</h1>
            <p>IAN GEOFREY SANGALANG</p>
            <p>Section: IV-BSIT B</p>
            <p>Welcome to my Node.js HTTP Server!</p>
        `);
    } 
    
    else if (req.url === "/about" && req.method === "GET") {
        res.statusCode = 200;
        res.end(`
            <h1>About</h1>
            <p>I am a BSIT student learning Node.js.</p>
        `);
    } 
    
    else if (req.url === "/contact" && req.method === "GET") {
        res.statusCode = 200;
        res.end(`
            <h1>Contact</h1>
            <p>Email: your-email@example.com</p>
        `);
    } 
    
    else {
        res.statusCode = 404;
        res.end(`
            <h1>404</h1>
            <p>Page not found</p>
        `);
    }
});

server.listen(8000, () => {
    console.log("Server running at http://localhost:8000");
});
