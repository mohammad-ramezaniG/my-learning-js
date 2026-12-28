import path from "node:path";

import {
    printHeader,
    printInfo,
    printSeparator
} from "./utils.js";

function detectFileType(extension) {
    switch (extension.toLowerCase()) {
        case ".js":
        case ".mjs":
        case ".cjs":
            return "JavaScript";

        case ".json":
            return "JSON";

        case ".ts":
            return "TypeScript";

        case ".html":
            return "HTML";

        case ".css":
            return "CSS";

        case ".py":
            return "Python";

        case ".txt":
            return "Text File";

        case ".pdf":
            return "PDF";

        case ".png":
        case ".jpg":
        case ".jpeg":
            return "Image";

        default:
            return "Unknown";
    }
}

export function analyzePath(filePath) {
    if (!filePath || !filePath.trim()) {
        throw new Error("File path is required.");
    }

    const absolutePath = path.resolve(filePath);

    const parsedPath = path.parse(absolutePath);

    const fileType = detectFileType(parsedPath.ext);

    printHeader("FILE ANALYSIS");

    printInfo(
        "File Name",
        parsedPath.base
    );

    printInfo(
        "File Name Without Extension",
        parsedPath.name
    );

    printInfo(
        "Extension",
        parsedPath.ext || "No Extension"
    );

    printSeparator();

    printInfo(
        "Directory",
        path.dirname(filePath)
    );

    printInfo(
        "Absolute Path",
        absolutePath
    );

    printInfo(
        "File Type",
        fileType
    );

    printSeparator();

    console.log("\nParsed Path:");

    console.log(parsedPath);
}