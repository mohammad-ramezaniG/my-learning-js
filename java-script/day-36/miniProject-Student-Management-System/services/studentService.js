
import students from "../data/students.js";
import delay from "../utils/delay.js";

// Get All Students
export async function getAllStudents() {

    await delay(2000);

    return students;

}

// Get Student By ID
export async function getStudentById(id) {

    await delay(1000);

    const student = students.find(student => student.id === id);

    if (!student) {
        throw new Error("Student not found");
    }

    return student;

}

// Search Students
export async function searchStudents(name) {

    await delay(1000);

    const result = students.filter(student =>
        student.name.toLowerCase().includes(name.toLowerCase())
    );

    return result;

}
