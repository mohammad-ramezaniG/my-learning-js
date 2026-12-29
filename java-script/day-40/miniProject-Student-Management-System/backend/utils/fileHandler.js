
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataPath = path.resolve(
    __dirname,
    "../data/students.json"
);

export async function readStudents() {
    try {
        const data = await readFile(dataPath, "utf-8");

        return JSON.parse(data);

    } catch (error) {
        if (error.code === "ENOENT") {
            return [];
        }

        throw error;
    }
}

export async function writeStudents(students) {
    await writeFile(
        dataPath,
        JSON.stringify(students, null, 2),
        "utf-8"
    );
}
