import http from "node:http";

const server = http.createServer((req, res) => {

    res.setHeader("Content-Type", "text/plain");

    if (req.url === "/" && req.method === "GET") {

        res.statusCode = 200;
        res.end("Welcome to My Server");

    } else if (req.url === "/about" && req.method === "GET") {

        res.statusCode = 200;
        res.end("About Us");

    } else if (req.url === "/contact" && req.method === "GET") {

        res.statusCode = 200;
        res.end("Contact Us");

    } else {

        res.statusCode = 404;
        res.end("Page Not Found");

    }

});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});