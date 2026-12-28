
import {
    getAllStudents,
    getStudentById,
    searchStudents
} from "./services/studentService.js";

import {
    getStudentGrades
} from "./services/gradeService.js";

// Calculate Average
function calculateAverage(subjects) {

    const total = subjects.reduce((sum, subject) => {
        return sum + subject.score;
    }, 0);

    return total / subjects.length;

}

// Main Function
async function main() {

    try {

        // 1. Get All Students
        console.log("Getting all students...");

        const students = await getAllStudents();

        console.log("\nAll Students:");
        console.log(students);


        // 2. Get Student By ID
        console.log("\nGetting student...");

        const studentId = 1;

        const [student, grades] = await Promise.all([
            getStudentById(studentId),
            getStudentGrades(studentId)
        ]);

        console.log("\nStudent Information:");
        console.log(student);

        console.log("\nStudent Grades:");
        console.log(grades);


        // 3. Calculate Average
        const average = calculateAverage(grades);

        console.log("\nStudent Average:");
        console.log(average);


        // 4. Search Students
        console.log("\nSearching Students...");

        const searchResult = await searchStudents("a");

        console.log("\nSearch Results:");
        console.log(searchResult);


    } catch (error) {

        console.log("\nError:", error.message);

    }

}

main();
