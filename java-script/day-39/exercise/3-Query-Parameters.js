import http from "node:http";

const server = http.createServer((req, res) => {

    const url = new URL(
        req.url,
        `http://${req.headers.host}`
    );

    res.setHeader("Content-Type", "application/json");

    if (url.pathname === "/search" && req.method === "GET") {

        const name = url.searchParams.get("name");
        const age = url.searchParams.get("age");

        if (!name) {

            res.statusCode = 400;

            res.end(JSON.stringify({
                error: "Name parameter is required"
            }));

            return;
        }

        res.statusCode = 200;

        res.end(JSON.stringify({
            name: name,
            age: age
        }));

    } else {

        res.statusCode = 404;

        res.end(JSON.stringify({
            error: "Route Not Found"
        }));

    }

});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});