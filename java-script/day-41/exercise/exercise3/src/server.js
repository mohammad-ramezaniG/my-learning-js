import http from "node:http";

import productRoutes from "./routes/productRoutes.js";

const PORT = 3000;

const server = http.createServer(async (req, res) => {

    try {

        let body = "";

        for await (const chunk of req) {
            body += chunk;
        }

        let parsedBody = {};

        if (body) {

            try {

                parsedBody = JSON.parse(body);

            } catch {

                res.writeHead(400, {
                    "Content-Type": "application/json"
                });

                res.end(JSON.stringify({
                    success: false,
                    message: "Invalid JSON"
                }));

                return;
            }
        }

        const handled = await productRoutes(
            req,
            res,
            parsedBody
        );

        if (!handled && !res.writableEnded) {

            res.writeHead(404, {
                "Content-Type": "application/json"
            });

            res.end(JSON.stringify({
                success: false,
                message: "Route not found"
            }));
        }

    } catch (error) {

        console.error(error);

        if (!res.writableEnded) {

            const statusCode = error.statusCode || 500;

            res.writeHead(statusCode, {
                "Content-Type": "application/json"
            });

            res.end(JSON.stringify({
                success: false,
                message: error.message,
                details: error.details || undefined
            }));
        }
    }

});

server.listen(PORT, () => {

    console.log(`Server running at http://localhost:${PORT}`);

});