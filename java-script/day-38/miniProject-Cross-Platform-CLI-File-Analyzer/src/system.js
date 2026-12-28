import process from "node:process";

import {
    printHeader,
    printInfo,
    printSeparator,
    formatBytes
} from "./utils.js";

export function showSystemInfo() {
    const memory = process.memoryUsage();

    printHeader("SYSTEM INFORMATION");

    printInfo(
        "Node.js Version",
        process.version
    );

    printInfo(
        "Operating System",
        process.platform
    );

    printInfo(
        "Architecture",
        process.arch
    );

    printInfo(
        "Current Working Directory",
        process.cwd()
    );

    printSeparator();

    printHeader("PROCESS INFORMATION");

    printInfo(
        "Process ID",
        process.pid
    );

    printInfo(
        "Parent Process ID",
        process.ppid
    );

    printInfo(
        "Process Uptime",
        `${process.uptime().toFixed(2)} seconds`
    );

    printSeparator();

    printHeader("MEMORY INFORMATION");

    printInfo(
        "RSS",
        formatBytes(memory.rss)
    );

    printInfo(
        "Heap Used",
        formatBytes(memory.heapUsed)
    );

    printInfo(
        "Heap Total",
        formatBytes(memory.heapTotal)
    );

    printInfo(
        "External Memory",
        formatBytes(memory.external)
    );

    printSeparator();
}