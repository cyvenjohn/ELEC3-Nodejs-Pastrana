// Name: Cyven John J. Pastrana
// Section: IV-BSIT A
// Activity: N3 - File Manager with fs and path
// Date: Nov. 22, 2026

const fs = require("fs");
const path = require("path");

const filesFolder = path.join(__dirname, "files");

// Show the details and contents of each file.
function listFiles() {
    const entries = fs.readdirSync(filesFolder, { withFileTypes: true });

    console.log("Files in the files folder:");

    let count = 0;

    for (const entry of entries) {
        if (entry.isFile()) {
            const filePath = path.join(filesFolder, entry.name);
            const contents = fs.readFileSync(filePath, "utf8");

            console.log("");
            console.log("Full path:", filePath);
            console.log("File name:", path.basename(filePath));
            console.log("Extension:", path.extname(filePath));
            console.log("Contents:");
            console.log(contents);

            count++;
        }
    }

    console.log("\nTotal files:", count);
}

function main() {
    const command = process.argv[2];
    const fileName = process.argv[3];
    const content = process.argv.slice(4).join(" ");

    // Create the storage folder if this is the first run.
    fs.mkdirSync(filesFolder, { recursive: true });

    if (command === "list") {
        listFiles();
        return;
    }

    const commands = ["create", "read", "update", "delete"];

    if (!commands.includes(command)) {
        console.log("Available commands: create, read, update, delete, list");
        return;
    }

    // Accept a plain text file name, such as notes.txt.
    if (!fileName || /[\\/:]/.test(fileName) ||
        path.extname(fileName).toLowerCase() !== ".txt") {
        console.log("Please enter a .txt file name, such as notes.txt.");
        return;
    }

    const filePath = path.join(filesFolder, fileName);

    if ((command === "create" || command === "update") && !content.trim()) {
        console.log("Please enter the text you want to save.");
        return;
    }

    if (command !== "create" && !fs.existsSync(filePath)) {
        console.log("File not found:", fileName);
        return;
    }

    switch (command) {
        case "create":
            // The "wx" flag protects an existing file from being overwritten.
            fs.writeFileSync(filePath, content, { flag: "wx" });
            console.log("Created:", fileName);
            break;

        case "read":
            console.log("Contents of", fileName);
            console.log(fs.readFileSync(filePath, "utf8"));
            break;

        case "update":
            // Start a new line and add the text after the old content.
            fs.appendFileSync(filePath, "\n" + content);
            console.log("Updated:", fileName);
            break;

        case "delete":
            fs.unlinkSync(filePath);
            console.log("Deleted:", fileName);
            break;
    }
}

try {
    main();
} catch (error) {
    if (error.code === "EEXIST") {
        console.log("That file already exists. Use update to add text.");
    } else {
        console.log("File error:", error.message);
    }
}