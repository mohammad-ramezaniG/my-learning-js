import {readFile} from "node:fs/promises";
import { writeFile } from "node:fs/promises";
import { appendFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

//تمرین 2
const student = 
    `
    Name: "Mohammad",
    Age: 19,
    Major: "Computer Science"`

async function write() {
    await writeFile("info.txt" , student)
}

await write()

//تمرین 1

async function read() {
    const data = await readFile("info.txt" , "utf8");

    console.log(data);
    
}

await read()

//تمرین 3

async function append() {
    const newStudent = 
    `
    Name: "Narges",
    Age: 16,
    Major: math
    `

    await appendFile("info.txt", "\n" + newStudent.trim() + "\n");

    const data = await readFile("info.txt" , "utf-8");

    console.log(data);
    
}

await append()

//تمرین 4
let students =  [
    {
        id: 1,
        name: "Mohammad",
        age: 19,
        grade: 19                
    },    
    {
        id: 2,
        name: "Narges",
        age: 16,
        grade: 20
    },
    {
        id: 3,
        name: "Ali",
        age: 21,
        grade: 20  
    }
];

async function json() {
    const data = JSON.stringify(students , null , 2);

    await writeFile("students.json" , data);
    const read = JSON.parse(await readFile("students.json" , "utf-8"))
    console.log(read);
    
}

await json()

//تمرین 5

// File paths
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const filePath = path.join(__dirname, "data", "users.json");

// Read users from JSON
async function readUsers() {
    try {
        const data = await readFile(filePath, "utf8");
        const users = JSON.parse(data);

        if (!Array.isArray(users)) {
            throw new Error("Users data must be an array!");
        }

        return users;

    } catch (error) {
        if (error.code === "ENOENT") {
            return [];
        }

        throw error;
    }
}

// Save users to JSON
async function saveUsers(users) {
    const data = JSON.stringify(users, null, 2);

    await writeFile(filePath, data, "utf8");
}

// CREATE
async function createUser(name, age, email) {
    try {
        const users = await readUsers();

        const newUser = {
            id: Date.now(),
            name,
            age,
            email
        };

        users.push(newUser);

        await saveUsers(users);

        console.log("User created:", newUser);

        return newUser;

    } catch (error) {
        console.error("Create Error:", error.message);
    }
}

// READ
async function getUsers() {
    try {
        const users = await readUsers();

        console.log("All Users:");
        console.log(users);

        return users;

    } catch (error) {
        console.error("Read Error:", error.message);
    }
}

// UPDATE
async function updateUser(id, newData) {
    try {
        const users = await readUsers();

        const userIndex = users.findIndex(
            user => user.id === id
        );

        if (userIndex === -1) {
            console.log("User not found!");
            return;
        }

        users[userIndex] = {
            ...users[userIndex],
            ...newData,
            id: users[userIndex].id
        };

        await saveUsers(users);

        console.log("User updated:", users[userIndex]);

    } catch (error) {
        console.error("Update Error:", error.message);
    }
}

// DELETE
async function deleteUser(id) {
    try {
        const users = await readUsers();

        const filteredUsers = users.filter(
            user => user.id !== id
        );

        if (filteredUsers.length === users.length) {
            console.log("User not found!");
            return;
        }

        await saveUsers(filteredUsers);

        console.log("User deleted successfully!");

    } catch (error) {
        console.error("Delete Error:", error.message);
    }
}

// TEST
async function main() {
    
    const user = await createUser(
        "Mohammad",
        19,
        "mohammad@example.com"
    );

    await createUser(
        "Ali",
        20,
        "ali@example.com"
    );

    await getUsers();

    if (user) {
        await updateUser(user.id, {
            age: 21,
            email: "new@example.com"
        });

        await getUsers();

        await deleteUser(user.id);

        await getUsers();
    }
}

main();


//تمرین 6

const filePath1 = path.join(
    __dirname,
    "data",
    "database.json"
);

async function readDatabase() {

    try {

        const data = await readFile(filePath1, "utf8");

        const database = JSON.parse(data);

        console.log("Database loaded successfully!");

        console.log(database);

        return database;

    } catch (error) {

        if (error.code === "ENOENT") {

            console.log("Error: Database file does not exist!");

        } else if (error instanceof SyntaxError) {

            console.log("Error: Invalid JSON format!");

        } else if (error.code === "EACCES") {

            console.log("Error: Permission denied!");

        } else {

            console.log("Unexpected error:", error.message);

        }

        return null;
    }
}

await readDatabase();