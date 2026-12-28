import {
    createStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent
} from "./src/studentService.js";

import { logAction } from "./src/logger.js";


async function main() {

    try {

        console.log("\n========== STUDENT MANAGEMENT SYSTEM ==========\n");


        // =====================================
        // 1. Create Students
        // =====================================

        console.log("Creating Students...\n");

        const student1 = await createStudent(
            "Ali",
            20,
            "Computer Science"
        );

        const student2 = await createStudent(
            "Reza",
            21,
            "Software Engineering"
        );

        const student3 = await createStudent(
            "Sara",
            19,
            "Artificial Intelligence"
        );

        console.log("Students Created Successfully!\n");


        // =====================================
        // 2. Get All Students
        // =====================================

        console.log("All Students:\n");

        let students = await getAllStudents();

        console.log(students);


        // =====================================
        // 3. Get Student By ID
        // =====================================

        console.log("\nSearching Student...\n");

        const foundStudent = await getStudentById(student1.id);

        console.log(foundStudent);


        // =====================================
        // 4. Update Student
        // =====================================

        console.log("\nUpdating Student...\n");

        const updatedStudent = await updateStudent(
            student2.id,
            {
                major: "Artificial Intelligence"
            }
        );

        console.log("Updated Student:");

        console.log(updatedStudent);


        // =====================================
        // 5. Delete Student
        // =====================================

        console.log("\nDeleting Student...\n");

        const deletedStudent = await deleteStudent(student3.id);

        console.log("Deleted Student:");

        console.log(deletedStudent);


        // =====================================
        // 6. Get Final Students
        // =====================================

        console.log("\nFinal Students List:\n");

        students = await getAllStudents();

        console.log(students);


        // =====================================
        // 7. Finish
        // =====================================

        await logAction("Student management program completed.");

        console.log("\n========== PROGRAM FINISHED ==========\n");

    } catch (error) {

        console.error("\nApplication Error:", error.message);

    }
}


// Run Application
main();