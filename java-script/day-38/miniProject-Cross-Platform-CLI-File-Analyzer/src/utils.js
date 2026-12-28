export function printHeader(title) {
    console.log("\n");
    console.log("================================");
    console.log(`       ${title}`);
    console.log("================================");
}

export function printSeparator() {
    console.log("--------------------------------");
}

export function printInfo(label, value) {
    console.log(`${label}: ${value}`);
}

export function formatBytes(bytes) {
    const mb = bytes / 1024 / 1024;

    return `${mb.toFixed(2)} MB`;
}

export function showHelp() {
    printHeader("FILE ANALYZER CLI");

    console.log(`
Available Commands:

  analyze <file-path>
      Analyze a file path.

  system
      Show system information.

  help
      Show available commands.

Examples:

  node index.js analyze ./data/users.json

  node index.js system

  node index.js help
    `);
}