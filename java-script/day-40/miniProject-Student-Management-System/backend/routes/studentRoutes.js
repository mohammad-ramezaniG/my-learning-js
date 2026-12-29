
import {
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent,
    patchStudent,
    deleteStudent
} from "../controllers/studentController.js";

import { sendResponse } from "../utils/response.js";

async function parseBody(req) {
    return new Promise((resolve, reject) => {
        let body = "";

        req.on("data", chunk => {
            body += chunk;

            if (body.length > 1_000_000) {
                reject(new Error("Payload too large"));
                req.destroy();
            }
        });

        req.on("end", () => {
            try {
                resolve(body ? JSON.parse(body) : {});
            } catch {
                reject(new Error("Invalid JSON"));
            }
        });

        req.on("error", reject);
    });
}

export async function studentRoutes(req, res, url) {
    const method = req.method;
    const pathname = url.pathname;

    if (pathname === "/api/v1/students") {
        if (method === "GET") {
            return getAllStudents(req, res, url);
        }

        if (method === "POST") {
            try {
                const body = await parseBody(req);

                return createStudent(req, res, body);

            } catch (error) {
                return sendResponse(res, 400, {
                    success: false,
                    message: error.message === "Payload too large"
                        ? "Request body is too large"
                        : "Invalid JSON"
                });
            }
        }
    }

    const match = pathname.match(
        /^\/api\/v1\/students\/(\d+)$/
    );

    if (match) {
        const id = Number(match[1]);

        if (!Number.isSafeInteger(id) || id < 1) {
            return sendResponse(res, 400, {
                success: false,
                message: "Invalid student ID"
            });
        }

        if (method === "GET") {
            return getStudentById(req, res, id);
        }

        if (method === "PUT" || method === "PATCH") {
            try {
                const body = await parseBody(req);

                if (method === "PUT") {
                    return updateStudent(req, res, id, body);
                }

                return patchStudent(req, res, id, body);

            } catch (error) {
                return sendResponse(res, 400, {
                    success: false,
                    message: error.message === "Payload too large"
                        ? "Request body is too large"
                        : "Invalid JSON"
                });
            }
        }

        if (method === "DELETE") {
            return deleteStudent(req, res, id);
        }
    }

    sendResponse(res, 404, {
        success: false,
        message: "Route not found"
    });
}
