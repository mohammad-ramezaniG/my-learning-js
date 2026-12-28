import {
    readFile,
    writeFile,
    mkdir
} from "node:fs/promises";

import path from "node:path";
import { fileURLToPath } from "node:url";
import { randomUUID } from "node:crypto";

import { logAction } from "./logger.js";

// Get current file directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Define data directory
const dataDirectory = path.join(__dirname, "..", "data");

// Define database file
const databaseFile = path.join(dataDirectory, "students.json");


// =====================================
// 1. Read Students
// =====================================

export async function readStudents() {
    try {
        const data = await readFile(databaseFile, "utf8");

        const students = JSON.parse(data);

        if (!Array.isArray(students)) {
            throw new Error("Invalid database format.");
        }

        return students;

    } catch (error) {

        if (error.code === "ENOENT") {
            return [];
        }

        if (error instanceof SyntaxError) {
            throw new Error("Database JSON is corrupted.");
        }

        throw error;
    }
}


// =====================================
// 2. Save Students
// =====================================

export async function saveStudents(students) {
    if (!Array.isArray(students)) {
        throw new TypeError("Students must be an array.");
    }

    try {
        await mkdir(dataDirectory, { recursive: true });

        const data = JSON.stringify(students, null, 2);

        await writeFile(databaseFile, data, "utf8");

    } catch (error) {
        throw new Error(`Saving students failed: ${error.message}`);
    }
}


// =====================================
// 3. Validate Student Data
// =====================================

function validateStudent(name, age, major) {

    if (typeof name !== "string" || name.trim() === "") {
        throw new Error("Student name is required.");
    }

    if (!Number.isInteger(age) || age <= 0) {
        throw new Error("Age must be a positive integer.");
    }

    if (typeof major !== "string" || major.trim() === "") {
        throw new Error("Student major is required.");
    }
}


// =====================================
// 4. Create Student
// =====================================

export async function createStudent(name, age, major) {

    validateStudent(name, age, major);

    const students = await readStudents();

    const newStudent = {
        id: randomUUID(),
        name: name.trim(),
        age,
        major: major.trim(),
        createdAt: new Date().toISOString()
    };

    students.push(newStudent);

    await saveStudents(students);

    await logAction(
        `Student created: ${newStudent.name} (ID: ${newStudent.id})`
    );

    return newStudent;
}


// =====================================
// 5. Get All Students
// =====================================

export async function getAllStudents() {

    const students = await readStudents();

    return students;
}


// =====================================
// 6. Get Student By ID
// =====================================

export async function getStudentById(id) {

    const students = await readStudents();

    const student = students.find(
        student => student.id === id
    );

    if (!student) {
        throw new Error("Student not found.");
    }

    return student;
}


// =====================================
// 7. Update Student
// =====================================

export async function updateStudent(id, updatedData) {

    const students = await readStudents();

    const studentIndex = students.findIndex(
        student => student.id === id
    );

    if (studentIndex === -1) {
        throw new Error("Student not found.");
    }

    const allowedFields = ["name", "age", "major"];

    const invalidFields = Object.keys(updatedData).filter(
        key => !allowedFields.includes(key)
    );

    if (invalidFields.length > 0) {
        throw new Error(
            `Invalid fields: ${invalidFields.join(", ")}`
        );
    }

    const currentStudent = students[studentIndex];

    const updatedStudent = {
        ...currentStudent,
        ...updatedData
    };

    validateStudent(
        updatedStudent.name,
        updatedStudent.age,
        updatedStudent.major
    );

    students[studentIndex] = updatedStudent;

    await saveStudents(students);

    await logAction(
        `Student updated: ${updatedStudent.name} (ID: ${id})`
    );

    return updatedStudent;
}


// =====================================
// 8. Delete Student
// =====================================

export async function deleteStudent(id) {

    const students = await readStudents();

    const student = students.find(
        student => student.id === id
    );

    if (!student) {
        throw new Error("Student not found.");
    }

    const updatedStudents = students.filter(
        student => student.id !== id
    );

    await saveStudents(updatedStudents);

    await logAction(
        `Student deleted: ${student.name} (ID: ${id})`
    );

    return student;
}