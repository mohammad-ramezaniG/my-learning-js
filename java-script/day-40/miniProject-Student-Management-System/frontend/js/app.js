
// =====================================
// CONFIGURATION
// =====================================

const API_URL = "http://localhost:3000/api/v1/students";


// =====================================
// DOM ELEMENTS
// =====================================

const studentsTableBody = document.querySelector(
    "#students-table-body"
);

const totalStudentsElement = document.querySelector(
    "#total-students"
);

const averageGradeElement = document.querySelector(
    "#average-grade"
);

const totalMajorsElement = document.querySelector(
    "#total-majors"
);

const searchInput = document.querySelector(
    "#search-input"
);

const majorFilter = document.querySelector(
    "#major-filter"
);

const studentModal = document.querySelector(
    "#student-modal"
);

const studentForm = document.querySelector(
    "#student-form"
);

const addStudentBtn = document.querySelector(
    "#add-student-btn"
);

const closeModalBtn = document.querySelector(
    "#close-modal-btn"
);

const cancelBtn = document.querySelector(
    "#cancel-btn"
);

const modalTitle = document.querySelector(
    "#modal-title"
);

const toast = document.querySelector(
    "#toast"
);


// =====================================
// FORM ELEMENTS
// =====================================

const nameInput = document.querySelector("#student-name");
const emailInput = document.querySelector("#student-email");
const ageInput = document.querySelector("#student-age");
const majorInput = document.querySelector("#student-major");
const gradeInput = document.querySelector("#student-grade");


// =====================================
// APPLICATION STATE
// =====================================

let students = [];

let editingStudentId = null;

let toastTimer;


// =====================================
// API REQUEST HELPER
// =====================================

async function apiRequest(
    endpoint,
    method = "GET",
    body = null
) {

    const options = {
        method,
        headers: {
            "Content-Type": "application/json"
        }
    };

    if (body !== null) {
        options.body = JSON.stringify(body);
    }

    const response = await fetch(
        `${API_URL}${endpoint}`,
        options
    );

    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            result.message || "Something went wrong"
        );
    }

    return result;
}


// =====================================
// FETCH ALL STUDENTS
// =====================================

async function fetchStudents() {

    try {

        studentsTableBody.innerHTML = `
            <tr>
                <td colspan="7">Loading...</td>
            </tr>
        `;

        const result = await apiRequest("");

        students = result.data;

        renderStudents(students);

        updateStatistics(students);

    } catch (error) {

        showToast(error.message, "error");

        studentsTableBody.innerHTML = `
            <tr>
                <td colspan="7" class="empty-message">
                    Failed to load students.
                </td>
            </tr>
        `;
    }
}


// =====================================
// RENDER STUDENTS
// =====================================

function renderStudents(studentList) {

    if (studentList.length === 0) {

        studentsTableBody.innerHTML = `
            <tr>
                <td colspan="7" class="empty-message">
                    No students found.
                </td>
            </tr>
        `;

        return;
    }

    studentsTableBody.innerHTML = studentList.map(student => {

        const id = escapeHTML(student.id);
        const name = escapeHTML(student.name);
        const email = escapeHTML(student.email);
        const age = escapeHTML(student.age);
        const major = escapeHTML(student.major);
        const grade = escapeHTML(student.grade);

        return `
            <tr>

                <td>${id}</td>

                <td class="student-name">
                    ${name}
                </td>

                <td>${email}</td>

                <td>${age}</td>

                <td>${major}</td>

                <td>
                    <span class="grade-badge">
                        ${grade}
                    </span>
                </td>

                <td>

                    <div class="actions">

                        <button
                            class="edit-btn"
                            data-action="edit"
                            data-id="${id}"
                        >
                            Edit
                        </button>

                        <button
                            class="delete-btn"
                            data-action="delete"
                            data-id="${id}"
                        >
                            Delete
                        </button>

                    </div>

                </td>

            </tr>
        `;

    }).join("");

}


// =====================================
// ESCAPE HTML
// =====================================

function escapeHTML(value) {

    return String(value).replace(
        /[&<>"']/g,
        character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[character]
    );
}


// =====================================
// UPDATE STATISTICS
// =====================================

function updateStatistics(studentList) {

    const total = studentList.length;

    const average = total
        ? studentList.reduce(
            (sum, student) => sum + Number(student.grade),
            0
        ) / total
        : 0;

    const majors = new Set(
        studentList.map(student => student.major)
    );

    totalStudentsElement.textContent = total;

    averageGradeElement.textContent = average.toFixed(2);

    totalMajorsElement.textContent = majors.size;
}


// =====================================
// OPEN MODAL
// =====================================

function openModal() {

    studentModal.classList.remove("hidden");
}


// =====================================
// CLOSE MODAL
// =====================================

function closeModal() {

    studentModal.classList.add("hidden");

    studentForm.reset();

    editingStudentId = null;

    modalTitle.textContent = "Add Student";
}


// =====================================
// RESET FORM
// =====================================

function resetForm() {

    studentForm.reset();

    editingStudentId = null;

    modalTitle.textContent = "Add Student";
}


// =====================================
// ADD STUDENT BUTTON
// =====================================

addStudentBtn.addEventListener("click", () => {

    resetForm();

    openModal();

});


// =====================================
// CLOSE MODAL EVENTS
// =====================================

closeModalBtn.addEventListener(
    "click",
    closeModal
);

cancelBtn.addEventListener(
    "click",
    closeModal
);

studentModal.addEventListener("click", event => {

    if (event.target === studentModal) {
        closeModal();
    }

});


// =====================================
// FORM SUBMISSION
// =====================================

studentForm.addEventListener("submit", async event => {

    event.preventDefault();

    const studentData = {

        name: nameInput.value.trim(),

        email: emailInput.value.trim(),

        age: Number(ageInput.value),

        major: majorInput.value,

        grade: Number(gradeInput.value)

    };


    // FRONTEND VALIDATION

    if (
        studentData.name.length < 2 ||
        studentData.name.length > 60
    ) {

        showToast(
            "Name must be between 2 and 60 characters",
            "error"
        );

        return;
    }

    if (
        !Number.isInteger(studentData.age) ||
        studentData.age < 16 ||
        studentData.age > 100
    ) {

        showToast("Invalid age", "error");

        return;
    }

    if (
        !Number.isFinite(studentData.grade) ||
        studentData.grade < 0 ||
        studentData.grade > 20
    ) {

        showToast("Grade must be between 0 and 20", "error");

        return;
    }


    try {

        if (editingStudentId !== null) {

            // PUT REQUEST

            await apiRequest(
                `/${editingStudentId}`,
                "PUT",
                studentData
            );

            showToast(
                "Student updated successfully"
            );

        } else {

            // POST REQUEST

            await apiRequest(
                "",
                "POST",
                studentData
            );

            showToast(
                "Student created successfully"
            );

        }

        closeModal();

        await fetchStudents();

    } catch (error) {

        showToast(error.message, "error");

    }

});


// =====================================
// EVENT DELEGATION
// =====================================

studentsTableBody.addEventListener("click", async event => {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const id = Number(button.dataset.id);

    const action = button.dataset.action;

    if (action === "edit") {

        editStudent(id);

    }

    if (action === "delete") {

        await deleteStudent(id);

    }

});


// =====================================
// EDIT STUDENT
// =====================================

function editStudent(id) {

    const student = students.find(
        student => student.id === id
    );

    if (!student) {

        showToast("Student not found", "error");

        return;
    }

    editingStudentId = id;

    nameInput.value = student.name;

    emailInput.value = student.email;

    ageInput.value = student.age;

    majorInput.value = student.major;

    gradeInput.value = student.grade;

    modalTitle.textContent = "Edit Student";

    openModal();

}


// =====================================
// DELETE STUDENT
// =====================================

async function deleteStudent(id) {

    const confirmed = confirm(
        "Are you sure you want to delete this student?"
    );

    if (!confirmed) return;

    try {

        // DELETE REQUEST

        await apiRequest(
            `/${id}`,
            "DELETE"
        );

        showToast(
            "Student deleted successfully"
        );

        await fetchStudents();

    } catch (error) {

        showToast(error.message, "error");

    }

}


// =====================================
// SEARCH STUDENTS
// =====================================

function filterStudents() {

    const searchValue = searchInput.value
        .trim()
        .toLowerCase();

    const majorValue = majorFilter.value
        .toLowerCase();

    const filteredStudents = students.filter(student => {

        const matchesSearch =
            student.name.toLowerCase().includes(searchValue) ||
            student.email.toLowerCase().includes(searchValue);

        const matchesMajor =
            !majorValue ||
            student.major.toLowerCase() === majorValue;

        return matchesSearch && matchesMajor;

    });

    renderStudents(filteredStudents);

}


// =====================================
// SEARCH EVENTS
// =====================================

searchInput.addEventListener(
    "input",
    filterStudents
);

majorFilter.addEventListener(
    "change",
    filterStudents
);


// =====================================
// TOAST NOTIFICATION
// =====================================

function showToast(message, type = "success") {

    clearTimeout(toastTimer);

    toast.textContent = message;

    toast.classList.remove("error");

    if (type === "error") {
        toast.classList.add("error");
    }

    toast.classList.add("show");

    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);

}


// =====================================
// INITIALIZE APPLICATION
// =====================================

fetchStudents();
