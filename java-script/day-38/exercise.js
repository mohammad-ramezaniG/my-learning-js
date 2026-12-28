//تمرین 1 Path Analyzer
import path from "node:path";

const filePath = process.argv[2];

if (!filePath) {
    console.error("Please provide a file path.");
    process.exitCode = 1;
} else {
    const absolutePath = path.resolve(filePath);

    const fileInfo = path.parse(absolutePath);

    console.log("File Information");
    console.log("-------------------------");

    console.log(`File Name: ${path.basename(absolutePath)}`);

    console.log(`Name: ${fileInfo.name}`);

    console.log(`Extension: ${fileInfo.ext}`);

    console.log(`Directory: ${path.dirname(absolutePath)}`);

    console.log(`Absolute Path: ${absolutePath}`);

    console.log("-------------------------");

    console.log("Complete Path Information:");

    console.log(fileInfo);
}

// تمرین 2  Path Builder

import path from "node:path";
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";

const rl = createInterface({
    input: stdin,
    output: stdout
});

try {
    const folder = await rl.question("Folder: ");

    const subfolder = await rl.question("Subfolder: ");

    const fileName = await rl.question("File Name: ");

    if (!folder || !subfolder || !fileName) {
        console.log("All fields are required.");
        process.exitCode = 1;
    } else {
        const finalPath = path.join(
            folder,
            subfolder,
            fileName
        );

        console.log("\nFinal Path:");
        console.log(finalPath);
    }
} finally {
    rl.close();
}

//تمرین 3  System Information

import process from "node:process";

const memory = process.memoryUsage();

const heapUsedMB = memory.heapUsed / 1024 / 1024;

const heapTotalMB = memory.heapTotal / 1024 / 1024;

const rssMB = memory.rss / 1024 / 1024;

console.log("System Information");
console.log("========================");

console.log(`Node.js Version: ${process.version}`);

console.log(`Operating System: ${process.platform}`);

console.log(`CPU Architecture: ${process.arch}`);

console.log(`Working Directory: ${process.cwd()}`);

console.log(`Process ID: ${process.pid}`);

console.log(`Process Uptime: ${process.uptime().toFixed(2)} seconds`);

console.log("========================");

console.log("Memory Usage");

console.log(`Heap Used: ${heapUsedMB.toFixed(2)} MB`);

console.log(`Heap Total: ${heapTotalMB.toFixed(2)} MB`);

console.log(`RSS: ${rssMB.toFixed(2)} MB`);

//تمرین 4  Command Line Arguments

const args = process.argv.slice(2);

if (args.length < 3) {
    console.error("Error: Please provide all required arguments.");

    console.log("Usage:");
    console.log("node index.js <name> <age> <role>");

    process.exitCode = 1;
} else {
    const [name, ageInput, role] = args;

    const age = Number(ageInput);

    if (!Number.isInteger(age) || age < 0) {
        console.error("Error: Age must be a valid positive integer.");

        process.exitCode = 1;
    } else {
        console.log("\nUser Information");
        console.log("====================");

        console.log(`Name: ${name}`);
        console.log(`Age: ${age}`);
        console.log(`Role: ${role}`);

        console.log("====================");
    }
}

//تمرین 5  File Extension Checker

import path from "node:path";

const fileName = process.argv[2];

if (!fileName) {
    console.error("Error: Please provide a file name.");

    process.exitCode = 1;
} else {
    const extension = path.extname(fileName).toLowerCase();

    console.log(`File: ${path.basename(fileName)}`);

    console.log(`Extension: ${extension}`);

    switch (extension) {
        case ".js":
        case ".mjs":
        case ".cjs":
            console.log("JavaScript File Detected");
            break;

        case ".json":
            console.log("JSON File Detected");
            break;

        default:
            console.log("Unknown File Type");
    }
}
