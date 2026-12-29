import http from "node:http";

const server = http.createServer(async (req, res) => {

    res.setHeader("Content-Type", "application/json");

    if (req.url !== "/users") {

        res.statusCode = 404;

        res.end(JSON.stringify({
            error: "Route Not Found"
        }));

        return;
    }

    if (req.method !== "POST") {

        res.statusCode = 405;
        res.setHeader("Allow", "POST");

        res.end(JSON.stringify({
            error: "Method Not Allowed"
        }));

        return;
    }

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

        const user = JSON.parse(body);

        if (
            typeof user.name !== "string" ||
            user.name.trim() === "" ||
            !Number.isInteger(user.age) ||
            user.age < 0 ||
            typeof user.major !== "string" ||
            user.major.trim() === ""
        ) {

            res.statusCode = 400;

            res.end(JSON.stringify({
                error: "Invalid User Data"
            }));

            return;
        }

        res.statusCode = 201;

        res.end(JSON.stringify({
            message: "User Created Successfully",
            user: {
                name: user.name.trim(),
                age: user.age,
                major: user.major.trim()
            }
        }));

    } catch (error) {

        if (error instanceof SyntaxError) {

            res.statusCode = 400;

            res.end(JSON.stringify({
                error: "Invalid JSON"
            }));

        } else {

            if (!res.headersSent) {

                res.statusCode = 500;

                res.end(JSON.stringify({
                    error: "Internal Server Error"
                }));

            }

        }

    }

});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});