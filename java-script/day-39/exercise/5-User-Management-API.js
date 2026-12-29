import http from "node:http";

let users = [
    {
        id: 1,
        name: "Mohammad",
        age: 19,
        major: "Computer Science"
    },
    {
        id: 2,
        name: "Narges",
        age: 22,
        major: "Software Engineering"
    }
];

function sendResponse(res, statusCode, data) {

    res.writeHead(statusCode, {
        "Content-Type": "application/json"
    });

    res.end(JSON.stringify(data));

}

function validateUser(data) {

    return (
        typeof data.name === "string" &&
        data.name.trim() !== "" &&
        Number.isInteger(data.age) &&
        data.age >= 0 &&
        typeof data.major === "string" &&
        data.major.trim() !== ""
    );

}

function validatePatch(data) {

    const allowedFields = ["name", "age", "major"];

    const keys = Object.keys(data);

    if (keys.length === 0) {
        return false;
    }

    return keys.every(key => {

        if (!allowedFields.includes(key)) {
            return false;
        }

        if (key === "name" || key === "major") {
            return typeof data[key] === "string" &&
                   data[key].trim() !== "";
        }

        if (key === "age") {
            return Number.isInteger(data[key]) &&
                   data[key] >= 0;
        }

        return false;

    });

}

async function getRequestBody(req) {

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

const server = http.createServer(async (req, res) => {

    const url = new URL(
        req.url,
        `http://${req.headers.host}`
    );

    const pathname = url.pathname;
    const method = req.method;

    // GET ALL USERS

    if (pathname === "/users" && method === "GET") {

        return sendResponse(res, 200, users);

    }

    // CREATE USER

    if (pathname === "/users" && method === "POST") {

        if (!req.headers["content-type"]?.includes("application/json")) {

            return sendResponse(res, 415, {
                error: "Content-Type must be application/json"
            });

        }

        try {

            const data = await getRequestBody(req);

            if (!validateUser(data)) {

                return sendResponse(res, 400, {
                    error: "Invalid User Data"
                });

            }

            const newUser = {
                id: Math.max(0, ...users.map(user => user.id)) + 1,
                name: data.name.trim(),
                age: data.age,
                major: data.major.trim()
            };

            users.push(newUser);

            return sendResponse(res, 201, {
                message: "User Created",
                user: newUser
            });

        } catch (error) {

            return sendResponse(
                res,
                error.statusCode || 400,
                { error: error.statusCode ? error.message : "Invalid JSON" }
            );

        }

    }

    // USER ID ROUTES

    const match = pathname.match(/^\/users\/([^/]+)$/);

    if (!match) {

        return sendResponse(res, 404, {
            error: "Route Not Found"
        });

    }

    const id = Number(match[1]);

    if (!Number.isSafeInteger(id) || id <= 0) {

        return sendResponse(res, 400, {
            error: "Invalid User ID"
        });

    }

    const userIndex = users.findIndex(user => user.id === id);

    const user = users[userIndex];

    if (!user) {

        return sendResponse(res, 404, {
            error: "User Not Found"
        });

    }

    // GET USER

    if (method === "GET") {

        return sendResponse(res, 200, user);

    }

    // PUT USER

    if (method === "PUT") {

        if (!req.headers["content-type"]?.includes("application/json")) {

            return sendResponse(res, 415, {
                error: "Content-Type must be application/json"
            });

        }

        try {

            const data = await getRequestBody(req);

            if (!validateUser(data)) {

                return sendResponse(res, 400, {
                    error: "Invalid User Data"
                });

            }

            users[userIndex] = {
                id: user.id,
                name: data.name.trim(),
                age: data.age,
                major: data.major.trim()
            };

            return sendResponse(res, 200, {
                message: "User Updated",
                user: users[userIndex]
            });

        } catch (error) {

            return sendResponse(
                res,
                error.statusCode || 400,
                { error: error.statusCode ? error.message : "Invalid JSON" }
            );

        }

    }

    // PATCH USER

    if (method === "PATCH") {

        if (!req.headers["content-type"]?.includes("application/json")) {

            return sendResponse(res, 415, {
                error: "Content-Type must be application/json"
            });

        }

        try {

            const data = await getRequestBody(req);

            if (
                !data ||
                typeof data !== "object" ||
                Array.isArray(data) ||
                !validatePatch(data)
            ) {

                return sendResponse(res, 400, {
                    error: "Invalid Update Data"
                });

            }

            const updatedUser = {
                ...user,
                ...data
            };

            users[userIndex] = {
                ...updatedUser,
                name: updatedUser.name.trim(),
                major: updatedUser.major.trim()
            };

            return sendResponse(res, 200, {
                message: "User Updated Successfully",
                user: users[userIndex]
            });

        } catch (error) {

            return sendResponse(
                res,
                error.statusCode || 400,
                { error: error.statusCode ? error.message : "Invalid JSON" }
            );

        }

    }

    // DELETE USER

    if (method === "DELETE") {

        users.splice(userIndex, 1);

        return sendResponse(res, 200, {
            message: "User Deleted Successfully"
        });

    }

    // METHOD NOT ALLOWED

    res.setHeader("Allow", "GET, PUT, PATCH, DELETE");

    return sendResponse(res, 405, {
        error: "Method Not Allowed"
    });

});

server.listen(3000, () => {
    console.log("User API running on http://localhost:3000");
});