import http from "node:http";

const server = http.createServer((req, res) => {

    console.log("HTTP Method:", req.method);
    console.log("Request URL:", req.url);
    console.log("User-Agent:", req.headers["user-agent"]);
    console.log("Content-Type:", req.headers["content-type"]);
    console.log("Host:", req.headers.host);

    res.writeHead(200, {
        "Content-Type": "application/json"
    });

    res.end(JSON.stringify({
        message: "Request information received successfully",
        method: req.method,
        url: req.url
    }));

});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});