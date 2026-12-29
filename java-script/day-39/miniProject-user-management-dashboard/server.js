import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PUBLIC_DIR = path.join(__dirname, "public");

const PORT = 3000;

let users = [
    {
        id: 1,
        name: "Mohammad",
        email: "mohammad@gmail.com",
        age: 19,
        role: "Developer"
    },
    {
        id: 2,
        name: "Narges",
        email: "narges@gmail.com",
        age: 22,
        role: "Designer"
    },
    {
        id: 3,
        name: "Ali",
        email: "ali@gmail.com",
        age: 25,
        role: "Manager"
    },
    {
        id: 4,
        name: "Sara",
        email: "sara@gmail.com",
        age: 21,
        role: "Developer"
    }
];

// ================================
// RESPONSE HELPER
// ================================

function sendJSON(res, statusCode, data) {

    res.writeHead(statusCode, {
        "Content-Type": "application/json; charset=utf-8"
    });

    res.end(JSON.stringify(data));

}

// ================================
// BODY PARSER
// ================================

async function getBody(req) {

    let body = "";

    for await (const chunk of req) {

        body += chunk.toString();

        if (Buffer.byteLength(body) > 10000) {

            const error = new Error("Request body too large");

            error.statusCode = 413;

            throw error;

        }

    }

    return JSON.parse(body);

}

// ================================
// VALIDATION
// ================================

function validateUser(data) {

    if (
        !data ||
        typeof data !== "object" ||
        Array.isArray(data)
    ) {
        return false;
    }

    return (
        typeof data.name === "string" &&
        data.name.trim() !== "" &&
        typeof data.email === "string" &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) &&
        Number.isInteger(data.age) &&
        data.age >= 1 &&
        data.age <= 120 &&
        typeof data.role === "string" &&
        ["Developer", "Designer", "Manager", "Student"].includes(data.role)
    );

}

// ================================
// SERVE STATIC FILES
// ================================

const mimeTypes = {
    ".html": "text/html",
    ".css": "text/css",
    ".js": "text/javascript"
};

async function serveStatic(req, res, pathname) {

    const requestedPath = pathname === "/"
        ? "index.html"
        : pathname.slice(1);

    const filePath = path.resolve(PUBLIC_DIR, requestedPath);

    const relativePath = path.relative(PUBLIC_DIR, filePath);

    if (
        relativePath === ".." ||
        relativePath.startsWith(`..${path.sep}`) ||
        path.isAbsolute(relativePath)
    ) {
        sendJSON(res, 403, {
            message: "Forbidden"
        });

        return;
    }

    try {

        const file = await fs.readFile(filePath);

        const extension = path.extname(filePath);

        const contentType = mimeTypes[extension];

        if (!contentType) {

            sendJSON(res, 404, {
                message: "File Not Found"
            });

            return;

        }

        res.writeHead(200, {
            "Content-Type": `${contentType}; charset=utf-8`
        });

        res.end(req.method === "HEAD" ? undefined : file);

    } catch (error) {

        if (error.code === "ENOENT") {

            sendJSON(res, 404, {
                message: "File Not Found"
            });

        } else {

            sendJSON(res, 500, {
                message: "Internal Server Error"
            });

        }

    }

}

// ================================
// API ROUTER
// ================================

async function handleAPI(req, res, url) {

    const pathname = url.pathname;
    const method = req.method;

    // GET ALL USERS

    if (pathname === "/api/users" && method === "GET") {

        return sendJSON(res, 200, {
            success: true,
            users
        });

    }

    // CREATE USER

    if (pathname === "/api/users" && method === "POST") {

        if (!req.headers["content-type"]?.includes("application/json")) {

            return sendJSON(res, 415, {
                success: false,
                message: "Content-Type must be application/json"
            });

        }

        try {

            const data = await getBody(req);

            if (!validateUser(data)) {

                return sendJSON(res, 400, {
                    success: false,
                    message: "Invalid user data"
                });

            }

            const emailExists = users.some(
                user => user.email.toLowerCase() === data.email.trim().toLowerCase()
            );

            if (emailExists) {

                return sendJSON(res, 409, {
                    success: false,
                    message: "Email already exists"
                });

            }

            const newUser = {
                id: Math.max(0, ...users.map(user => user.id)) + 1,
                name: data.name.trim(),
                email: data.email.trim().toLowerCase(),
                age: data.age,
                role: data.role
            };

            users.push(newUser);

            return sendJSON(res, 201, {
                success: true,
                message: "User created successfully",
                user: newUser
            });

        } catch (error) {

            return sendJSON(res, error.statusCode || 400, {
                success: false,
                message: error.statusCode
                    ? error.message
                    : "Invalid JSON"
            });

        }

    }

    // MATCH USER ID

    const match = pathname.match(/^\/api\/users\/([^/]+)$/);

    if (!match) {

        return sendJSON(res, 404, {
            success: false,
            message: "Route not found"
        });

    }

    const id = Number(match[1]);

    if (!Number.isSafeInteger(id) || id <= 0) {

        return sendJSON(res, 400, {
            success: false,
            message: "Invalid user ID"
        });

    }

    const userIndex = users.findIndex(
        user => user.id === id
    );

    if (userIndex === -1) {

        return sendJSON(res, 404, {
            success: false,
            message: "User not found"
        });

    }

    const user = users[userIndex];

    // GET USER

    if (method === "GET") {

        return sendJSON(res, 200, {
            success: true,
            user
        });

    }

    // PUT USER

    if (method === "PUT") {

        try {

            const data = await getBody(req);

            if (!validateUser(data)) {

                return sendJSON(res, 400, {
                    success: false,
                    message: "Invalid user data"
                });

            }

            const emailExists = users.some(
                item =>
                    item.id !== id &&
                    item.email.toLowerCase() === data.email.trim().toLowerCase()
            );

            if (emailExists) {

                return sendJSON(res, 409, {
                    success: false,
                    message: "Email already exists"
                });

            }

            users[userIndex] = {
                id,
                name: data.name.trim(),
                email: data.email.trim().toLowerCase(),
                age: data.age,
                role: data.role
            };

            return sendJSON(res, 200, {
                success: true,
                message: "User updated successfully",
                user: users[userIndex]
            });

        } catch (error) {

            return sendJSON(res, error.statusCode || 400, {
                success: false,
                message: error.statusCode
                    ? error.message
                    : "Invalid JSON"
            });

        }

    }

    // PATCH USER

    if (method === "PATCH") {

        try {

            const data = await getBody(req);

            if (
                !data ||
                typeof data !== "object" ||
                Array.isArray(data)
            ) {

                return sendJSON(res, 400, {
                    success: false,
                    message: "Invalid update data"
                });

            }

            const allowedFields = ["name", "email", "age", "role"];

            const keys = Object.keys(data);

            if (
                keys.length === 0 ||
                !keys.every(key => allowedFields.includes(key))
            ) {

                return sendJSON(res, 400, {
                    success: false,
                    message: "Invalid fields"
                });

            }

            const updatedUser = {
                ...user,
                ...data
            };

            if (!validateUser(updatedUser)) {

                return sendJSON(res, 400, {
                    success: false,
                    message: "Invalid user data"
                });

            }

            const emailExists = users.some(
                item =>
                    item.id !== id &&
                    item.email.toLowerCase() === updatedUser.email.trim().toLowerCase()
            );

            if (emailExists) {

                return sendJSON(res, 409, {
                    success: false,
                    message: "Email already exists"
                });

            }

            users[userIndex] = {
                ...updatedUser,
                name: updatedUser.name.trim(),
                email: updatedUser.email.trim().toLowerCase()
            };

            return sendJSON(res, 200, {
                success: true,
                message: "User updated successfully",
                user: users[userIndex]
            });

        } catch (error) {

            return sendJSON(res, error.statusCode || 400, {
                success: false,
                message: error.statusCode
                    ? error.message
                    : "Invalid JSON"
            });

        }

    }

    // DELETE USER

    if (method === "DELETE") {

        users.splice(userIndex, 1);

        return sendJSON(res, 200, {
            success: true,
            message: "User deleted successfully"
        });

    }

    res.setHeader("Allow", "GET, PUT, PATCH, DELETE");

    return sendJSON(res, 405, {
        success: false,
        message: "Method not allowed"
    });

}

// ================================
// MAIN SERVER
// ================================

const server = http.createServer(async (req, res) => {

    const url = new URL(
        req.url,
        `http://${req.headers.host || "localhost"}`
    );

    const pathname = url.pathname;

    // API REQUESTS

    if (pathname.startsWith("/api/")) {

        try {

            await handleAPI(req, res, url);

        } catch {

            if (!res.headersSent) {

                sendJSON(res, 500, {
                    success: false,
                    message: "Internal Server Error"
                });

            }

        }

        return;

    }

    // STATIC FILES

    if (req.method === "GET" || req.method === "HEAD") {

        await serveStatic(req, res, pathname);

        return;

    }

    sendJSON(res, 405, {
        success: false,
        message: "Method Not Allowed"
    });

});

// ================================
// SERVER LISTEN
// ================================

server.listen(PORT, () => {

    console.log(`
================================
User Management Dashboard
================================

Server: http://localhost:${PORT}

API: http://localhost:${PORT}/api/users

Status: Running
`);

});