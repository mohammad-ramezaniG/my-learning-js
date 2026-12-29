// ================================
// DOM ELEMENTS
// ================================

const usersTable = document.querySelector("#users-table");

const totalUsers = document.querySelector("#total-users");

const totalDevelopers = document.querySelector("#total-developers");

const totalDesigners = document.querySelector("#total-designers");

const averageAge = document.querySelector("#average-age");

const searchInput = document.querySelector("#search-input");

const roleFilter = document.querySelector("#role-filter");

const addUserBtn = document.querySelector("#add-user-btn");

const refreshBtn = document.querySelector("#refresh-btn");

const userModal = document.querySelector("#user-modal");

const userForm = document.querySelector("#user-form");

const modalTitle = document.querySelector("#modal-title");

const closeModalBtn = document.querySelector("#close-modal");

const cancelBtn = document.querySelector("#cancel-btn");

const userIdInput = document.querySelector("#user-id");

const nameInput = document.querySelector("#name");

const emailInput = document.querySelector("#email");

const ageInput = document.querySelector("#age");

const roleInput = document.querySelector("#role");

const toast = document.querySelector("#toast");

const resultsCount = document.querySelector("#results-count");

// ================================
// STATE
// ================================

let users = [];

let toastTimer;

// ================================
// API REQUEST
// ================================

async function apiRequest(url, options = {}) {

    const response = await fetch(url, {
        ...options,
        headers: {
            ...(options.body ? {
                "Content-Type": "application/json"
            } : {}),
            ...options.headers
        }
    });

    const data = await response.json();

    if (!response.ok) {

        throw new Error(
            data.message || "Something went wrong"
        );

    }

    return data;

}

// ================================
// GET USERS
// ================================

async function loadUsers() {

    try {

        const data = await apiRequest("/api/users");

        users = data.users;

        renderUsers();

        updateStatistics();

    } catch (error) {

        showToast(error.message, "error");

    }

}

// ================================
// RENDER USERS
// ================================

function renderUsers() {

    usersTable.replaceChildren();

    const searchValue = searchInput.value
        .trim()
        .toLowerCase();

    const selectedRole = roleFilter.value;

    const filteredUsers = users.filter(user => {

        const matchesSearch =
            user.name.toLowerCase().includes(searchValue) ||
            user.email.toLowerCase().includes(searchValue);

        const matchesRole =
            selectedRole === "all" ||
            user.role === selectedRole;

        return matchesSearch && matchesRole;

    });

    resultsCount.textContent =
        `${filteredUsers.length} users`;

    if (filteredUsers.length === 0) {

        const row = document.createElement("tr");

        const cell = document.createElement("td");

        cell.colSpan = 6;

        cell.textContent = "No users found.";

        row.append(cell);

        usersTable.append(row);

        return;

    }

    filteredUsers.forEach(user => {

        const row = document.createElement("tr");

        const idCell = document.createElement("td");

        idCell.textContent = user.id;

        const nameCell = document.createElement("td");

        nameCell.textContent = user.name;

        const emailCell = document.createElement("td");

        emailCell.textContent = user.email;

        const ageCell = document.createElement("td");

        ageCell.textContent = user.age;

        const roleCell = document.createElement("td");

        const roleBadge = document.createElement("span");

        roleBadge.className = "role-badge";

        roleBadge.textContent = user.role;

        roleCell.append(roleBadge);

        const actionsCell = document.createElement("td");

        const actionsDiv = document.createElement("div");

        actionsDiv.className = "actions";

        const editBtn = document.createElement("button");

        editBtn.className = "action-btn edit-btn";

        editBtn.textContent = "Edit";

        editBtn.dataset.action = "edit";

        editBtn.dataset.id = user.id;

        const deleteBtn = document.createElement("button");

        deleteBtn.className = "action-btn delete-btn";

        deleteBtn.textContent = "Delete";

        deleteBtn.dataset.action = "delete";

        deleteBtn.dataset.id = user.id;

        actionsDiv.append(editBtn, deleteBtn);

        actionsCell.append(actionsDiv);

        row.append(
            idCell,
            nameCell,
            emailCell,
            ageCell,
            roleCell,
            actionsCell
        );

        usersTable.append(row);

    });

}

// ================================
// UPDATE STATISTICS
// ================================

function updateStatistics() {

    totalUsers.textContent = users.length;

    const developers = users.filter(
        user => user.role === "Developer"
    ).length;

    const designers = users.filter(
        user => user.role === "Designer"
    ).length;

    const average = users.length
        ? users.reduce((sum, user) => sum + user.age, 0) / users.length
        : 0;

    totalDevelopers.textContent = developers;

    totalDesigners.textContent = designers;

    averageAge.textContent = average.toFixed(1);

}

// ================================
// OPEN MODAL
// ================================

function openModal(user = null) {

    userForm.reset();

    if (user) {

        modalTitle.textContent = "Edit User";

        userIdInput.value = user.id;

        nameInput.value = user.name;

        emailInput.value = user.email;

        ageInput.value = user.age;

        roleInput.value = user.role;

    } else {

        modalTitle.textContent = "Add New User";

        userIdInput.value = "";

    }

    userModal.classList.remove("hidden");

}

// ================================
// CLOSE MODAL
// ================================

function closeModal() {

    userModal.classList.add("hidden");

    userForm.reset();

    userIdInput.value = "";

}

// ================================
// ADD / UPDATE USER
// ================================

async function saveUser(event) {

    event.preventDefault();

    if (!userForm.reportValidity()) {
        return;
    }

    const userId = userIdInput.value;

    const userData = {

        name: nameInput.value.trim(),

        email: emailInput.value.trim(),

        age: Number(ageInput.value),

        role: roleInput.value

    };

    try {

        if (userId) {

            await apiRequest(`/api/users/${userId}`, {

                method: "PUT",

                body: JSON.stringify(userData)

            });

            showToast("User updated successfully");

        } else {

            await apiRequest("/api/users", {

                method: "POST",

                body: JSON.stringify(userData)

            });

            showToast("User created successfully");

        }

        closeModal();

        await loadUsers();

    } catch (error) {

        showToast(error.message, "error");

    }

}

// ================================
// DELETE USER
// ================================

async function deleteUser(id) {

    const confirmed = confirm(
        "Are you sure you want to delete this user?"
    );

    if (!confirmed) {
        return;
    }

    try {

        await apiRequest(`/api/users/${id}`, {
            method: "DELETE"
        });

        showToast("User deleted successfully");

        await loadUsers();

    } catch (error) {

        showToast(error.message, "error");

    }

}

// ================================
// EVENT DELEGATION
// ================================

usersTable.addEventListener("click", event => {

    const button = event.target.closest("button[data-action]");

    if (!button) {
        return;
    }

    const id = Number(button.dataset.id);

    const action = button.dataset.action;

    if (action === "edit") {

        const user = users.find(user => user.id === id);

        if (user) {
            openModal(user);
        }

    }

    if (action === "delete") {

        deleteUser(id);

    }

});

// ================================
// SEARCH
// ================================

searchInput.addEventListener("input", () => {

    renderUsers();

});

// ================================
// ROLE FILTER
// ================================

roleFilter.addEventListener("change", () => {

    renderUsers();

});

// ================================
// BUTTON EVENTS
// ================================

addUserBtn.addEventListener("click", () => {

    openModal();

});

closeModalBtn.addEventListener("click", closeModal);

cancelBtn.addEventListener("click", closeModal);

refreshBtn.addEventListener("click", loadUsers);

// ================================
// FORM SUBMIT
// ================================

userForm.addEventListener("submit", saveUser);

// ================================
// MODAL OUTSIDE CLICK
// ================================

userModal.addEventListener("click", event => {

    if (event.target === userModal) {

        closeModal();

    }

});

// ================================
// TOAST MESSAGE
// ================================

function showToast(message, type = "success") {

    clearTimeout(toastTimer);

    toast.textContent = message;

    toast.style.background =
        type === "error" ? "#dc2626" : "#16a34a";

    toast.classList.remove("hidden");

    toastTimer = setTimeout(() => {

        toast.classList.add("hidden");

    }, 3000);

}

// ================================
// INITIALIZE APP
// ================================

loadUsers();