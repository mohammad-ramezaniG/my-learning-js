
import http from "node:http";

import { studentRoutes } from "./routes/studentRoutes.js";

const PORT = 3000;

const server = http.createServer(async (req, res) => {
    const url = new URL(
        req.url,
        `http://${req.headers.host || "localhost"}`
    );

    // CORS
    res.setHeader("Access-Control-Allow-Origin", "*");

    res.setHeader(
        "Access-Control-Allow-Methods",
        "GET, POST, PUT, PATCH, DELETE, OPTIONS"
    );

    res.setHeader(
        "Access-Control-Allow-Headers",
        "Content-Type, Authorization"
    );

    // Preflight Request
    if (req.method === "OPTIONS") {
        res.writeHead(204);
        return res.end();
    }

    try {
        if (url.pathname.startsWith("/api/v1/students")) {
            await studentRoutes(req, res, url);
        } else {
            res.writeHead(404, {
                "Content-Type": "application/json"
            });

            res.end(JSON.stringify({
                success: false,
                message: "API endpoint not found"
            }));
        }

    } catch (error) {
        console.error(error);

        if (!res.headersSent) {
            res.writeHead(500, {
                "Content-Type": "application/json"
            });

            res.end(JSON.stringify({
                success: false,
                message: "Internal Server Error"
            }));
        }
    }
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
