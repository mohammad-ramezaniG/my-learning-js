import http from "node:http";

const server = http.createServer(async (req, res) => {

    const url = new URL(
        req.url,
        `http://${req.headers.host}`
    );

    res.setHeader("Content-Type", "application/json");

    // ROUTE NOT FOUND

    if (url.pathname !== "/users") {

        res.statusCode = 404;

        res.end(JSON.stringify({
            error: "Route Not Found"
        }));

        return;
    }

    // INVALID METHOD

    if (!["GET", "POST"].includes(req.method)) {

        res.statusCode = 405;
        res.setHeader("Allow", "GET, POST");

        res.end(JSON.stringify({
            error: "Method Not Allowed"
        }));

        return;
    }

    // GET REQUEST

    if (req.method === "GET") {

        res.statusCode = 200;

        res.end(JSON.stringify({
            message: "Users retrieved successfully"
        }));

        return;
    }

    // CONTENT TYPE CHECK

    if (!req.headers["content-type"]?.includes("application/json")) {

        res.statusCode = 415;

        res.end(JSON.stringify({
            error: "Content-Type must be application/json"
        }));

        return;
    }

    try {

        let body = "";

        for await (const chunk of req) {

            body += chunk.toString();

            if (Buffer.byteLength(body) > 10000) {

                res.statusCode = 413;

                res.end(JSON.stringify({
                    error: "Request Body Too Large"
                }));

                return;
            }

        }

        // INVALID JSON

        let data;

        try {

            data = JSON.parse(body);

        } catch {

            res.statusCode = 400;

            res.end(JSON.stringify({
                error: "Invalid JSON"
            }));

            return;

        }

        // MISSING FIELDS

        if (
            typeof data.name !== "string" ||
            data.name.trim() === "" ||
            !Number.isInteger(data.age)
        ) {

            res.statusCode = 400;

            res.end(JSON.stringify({
                error: "Missing or Invalid Fields"
            }));

            return;

        }

        // SUCCESS

        res.statusCode = 201;

        res.end(JSON.stringify({
            message: "User Created Successfully",
            user: data
        }));

    } catch {

        if (!res.headersSent) {

            res.statusCode = 500;

            res.end(JSON.stringify({
                error: "Internal Server Error"
            }));

        }

    }

});

server.listen(3000, () => {
    console.log("Error Handling Server running on port 3000");
});