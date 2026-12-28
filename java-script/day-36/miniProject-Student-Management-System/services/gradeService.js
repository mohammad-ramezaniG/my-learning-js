
import grades from "../data/grades.js";
import delay from "../utils/delay.js";

// Get Student Grades
export async function getStudentGrades(studentId) {

    await delay(3000);

    const studentGrades = grades.find(
        grade => grade.studentId === studentId
    );

    if (!studentGrades || studentGrades.subjects.length === 0) {
        throw new Error("Grades not found");
    }

    return studentGrades.subjects;

}
