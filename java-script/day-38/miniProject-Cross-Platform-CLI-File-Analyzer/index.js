import process from "node:process";

import { analyzePath } from "./src/analyzer.js";

import { showSystemInfo } from "./src/system.js";

import { showHelp } from "./src/utils.js";

const args = process.argv.slice(2);

const command = args[0];

const input = args[1];

try {
    switch (command) {
        case "analyze":

            if (!input) {
                throw new Error(
                    "Please provide a file path."
                );
            }

            analyzePath(input);

            break;

        case "system":

            showSystemInfo();

            break;

        case "help":

            showHelp();

            break;

        default:

            console.log("Unknown command.");

            showHelp();

            process.exitCode = 1;
    }

} catch (error) {

    console.error("\nError:", error.message);

    process.exitCode = 1;

}