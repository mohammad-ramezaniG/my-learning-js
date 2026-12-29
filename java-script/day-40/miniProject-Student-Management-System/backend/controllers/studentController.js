
import {
    readStudents,
    writeStudents
} from "../utils/fileHandler.js";

import { sendResponse } from "../utils/response.js";

// GET ALL STUDENTS
export async function getAllStudents(req, res, url) {
    try {
        let students = await readStudents();

        const search = url.searchParams.get("search");
        const major = url.searchParams.get("major");

        if (search) {
            students = students.filter(student =>
                student.name.toLowerCase().includes(search.toLowerCase()) ||
                student.email.toLowerCase().includes(search.toLowerCase())
            );
        }

        if (major) {
            students = students.filter(student =>
                student.major.toLowerCase() === major.toLowerCase()
            );
        }

        sendResponse(res, 200, {
            success: true,
            count: students.length,
            data: students
        });

    } catch (error) {
        sendResponse(res, 500, {
            success: false,
            message: "Failed to fetch students"
        });
    }
}

// GET STUDENT BY ID
export async function getStudentById(req, res, id) {
    try {
        const students = await readStudents();

        const student = students.find(
            student => student.id === id
        );

        if (!student) {
            return sendResponse(res, 404, {
                success: false,
                message: "Student not found"
            });
        }

        sendResponse(res, 200, {
            success: true,
            data: student
        });

    } catch (error) {
        sendResponse(res, 500, {
            success: false,
            message: "Internal server error"
        });
    }
}

// CREATE STUDENT
export async function createStudent(req, res, body) {
    try {
        const { name, email, age, major, grade } = body;

        if (
            !name?.trim() ||
            !email?.trim() ||
            !major?.trim() ||
            age === undefined ||
            grade === undefined
        ) {
            return sendResponse(res, 400, {
                success: false,
                message: "All fields are required"
            });
        }

        const parsedAge = Number(age);
        const parsedGrade = Number(grade);

        if (
            !Number.isInteger(parsedAge) ||
            parsedAge < 16 ||
            parsedAge > 100 ||
            !Number.isFinite(parsedGrade) ||
            parsedGrade < 0 ||
            parsedGrade > 20
        ) {
            return sendResponse(res, 422, {
                success: false,
                message: "Invalid age or grade"
            });
        }

        const students = await readStudents();

        const normalizedEmail = email.trim().toLowerCase();

        const emailExists = students.some(student =>
            student.email.toLowerCase() === normalizedEmail
        );

        if (emailExists) {
            return sendResponse(res, 409, {
                success: false,
                message: "Email already exists"
            });
        }

        const newStudent = {
            id: students.length
                ? Math.max(...students.map(s => s.id)) + 1
                : 1,
            name: name.trim(),
            email: normalizedEmail,
            age: parsedAge,
            major: major.trim(),
            grade: parsedGrade
        };

        students.push(newStudent);

        await writeStudents(students);

        sendResponse(res, 201, {
            success: true,
            message: "Student created successfully",
            data: newStudent
        });

    } catch (error) {
        sendResponse(res, 500, {
            success: false,
            message: "Failed to create student"
        });
    }
}

// UPDATE STUDENT (PUT)
export async function updateStudent(req, res, id, body) {
    try {
        const students = await readStudents();

        const index = students.findIndex(
            student => student.id === id
        );

        if (index === -1) {
            return sendResponse(res, 404, {
                success: false,
                message: "Student not found"
            });
        }

        const { name, email, age, major, grade } = body;

        if (
            typeof name !== "string" ||
            !name.trim() ||
            typeof email !== "string" ||
            !email.trim() ||
            typeof major !== "string" ||
            !major.trim() ||
            age === undefined ||
            grade === undefined
        ) {
            return sendResponse(res, 400, {
                success: false,
                message: "All fields are required for PUT"
            });
        }

        const parsedAge = Number(age);
        const parsedGrade = Number(grade);

        if (
            !Number.isInteger(parsedAge) ||
            parsedAge < 16 ||
            parsedAge > 100 ||
            !Number.isFinite(parsedGrade) ||
            parsedGrade < 0 ||
            parsedGrade > 20
        ) {
            return sendResponse(res, 422, {
                success: false,
                message: "Invalid age or grade"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const emailExists = students.some(student =>
            student.id !== id &&
            student.email.toLowerCase() === normalizedEmail
        );

        if (emailExists) {
            return sendResponse(res, 409, {
                success: false,
                message: "Email already exists"
            });
        }

        const updatedStudent = {
            id,
            name: name.trim(),
            email: normalizedEmail,
            age: parsedAge,
            major: major.trim(),
            grade: parsedGrade
        };

        students[index] = updatedStudent;

        await writeStudents(students);

        sendResponse(res, 200, {
            success: true,
            message: "Student updated successfully",
            data: updatedStudent
        });

    } catch (error) {
        sendResponse(res, 500, {
            success: false,
            message: "Failed to update student"
        });
    }
}

// PATCH STUDENT
export async function patchStudent(req, res, id, body) {
    try {
        const students = await readStudents();

        const index = students.findIndex(
            student => student.id === id
        );

        if (index === -1) {
            return sendResponse(res, 404, {
                success: false,
                message: "Student not found"
            });
        }

        const allowedFields = [
            "name",
            "email",
            "age",
            "major",
            "grade"
        ];

        const keys = Object.keys(body);

        if (
            keys.length === 0 ||
            keys.some(key => !allowedFields.includes(key))
        ) {
            return sendResponse(res, 400, {
                success: false,
                message: "Invalid fields"
            });
        }

        const currentStudent = students[index];

        const updatedStudent = {
            ...currentStudent,
            ...body
        };

        if (
            typeof updatedStudent.name !== "string" ||
            !updatedStudent.name.trim() ||
            typeof updatedStudent.email !== "string" ||
            !updatedStudent.email.trim() ||
            typeof updatedStudent.major !== "string" ||
            !updatedStudent.major.trim() ||
            !Number.isInteger(Number(updatedStudent.age)) ||
            Number(updatedStudent.age) < 16 ||
            Number(updatedStudent.age) > 100 ||
            !Number.isFinite(Number(updatedStudent.grade)) ||
            Number(updatedStudent.grade) < 0 ||
            Number(updatedStudent.grade) > 20
        ) {
            return sendResponse(res, 422, {
                success: false,
                message: "Invalid student data"
            });
        }

        updatedStudent.name = updatedStudent.name.trim();
        updatedStudent.email = updatedStudent.email.trim().toLowerCase();
        updatedStudent.major = updatedStudent.major.trim();
        updatedStudent.age = Number(updatedStudent.age);
        updatedStudent.grade = Number(updatedStudent.grade);

        const emailExists = students.some(student =>
            student.id !== id &&
            student.email.toLowerCase() === updatedStudent.email
        );

        if (emailExists) {
            return sendResponse(res, 409, {
                success: false,
                message: "Email already exists"
            });
        }

        students[index] = updatedStudent;

        await writeStudents(students);

        sendResponse(res, 200, {
            success: true,
            message: "Student partially updated",
            data: updatedStudent
        });

    } catch (error) {
        sendResponse(res, 500, {
            success: false,
            message: "Failed to update student"
        });
    }
}

// DELETE STUDENT
export async function deleteStudent(req, res, id) {
    try {
        const students = await readStudents();

        const filteredStudents = students.filter(
            student => student.id !== id
        );

        if (filteredStudents.length === students.length) {
            return sendResponse(res, 404, {
                success: false,
                message: "Student not found"
            });
        }

        await writeStudents(filteredStudents);

        sendResponse(res, 200, {
            success: true,
            message: "Student deleted successfully"
        });

    } catch (error) {
        sendResponse(res, 500, {
            success: false,
            message: "Failed to delete student"
        });
    }
}
