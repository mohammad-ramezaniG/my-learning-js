import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Get current file directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create logs directory path
const logsDirectory = path.join(__dirname, "..", "logs");

// Create log file path
const logsFile = path.join(logsDirectory, "logs.txt");

// Logger function
export async function logAction(message) {
    try {
        // Create logs directory if it doesn't exist
        await mkdir(logsDirectory, { recursive: true });

        // Generate current date and time
        const timestamp = new Date().toISOString();

        // Create log message
        const logMessage = `[${timestamp}] ${message}\n`;

        // Append message to log file
        await appendFile(logsFile, logMessage, "utf8");

    } catch (error) {
        console.error("Logger Error:", error.message);
    }
}