# ELEC 3 – Node.js

**Name:** Cyven John J. Pastrana  
**Section:** IV-BSIT A  
**Assignment:**  Set 1 and Set 2 – Node.js Activities

## Activities

| Activity | Description |
|---|---|
| [N1 – Project Setup and Package Management](set1/n1-setup/) | Sets up a Node.js project with npm and runs it using a start script. |
| [N2 – Modular Calculator](set1/n2-calculator/) | Uses separate modules to calculate and format results for five operations. |
| [N3 – File Manager](set1/n3-file-manager/) | Creates, reads, updates, deletes, and lists text files from the command line. |
| [N4 – Basic HTTP Server](set2/n4-server/) | Uses the built-in HTTP module to serve three pages on port 8000 and return 404 for unknown URLs. |
| [N5 – REST-style API](set2/n5-api/) | Uses GET, POST, PUT, and DELETE to manage student records stored in an array. |
| [N6 – Middleware and API Testing](set2/n6-middleware/) | Logs each API request and sets the JSON response header through middleware. |

## How to Run

Open CMD in the `ELEC3-Nodejs-Pastrana` folder.

### N1 – Project Setup

Install the dependencies, then run the start script.

    npm --prefix set1/n1-setup install
    npm --prefix set1/n1-setup start

![N1 output from npm start](set1/n1-setup/screenshots/npm-start.png)

### N2 – Modular Calculator

Enter an operation followed by its numbers. For example, this command adds 12 and 8.

    node set1/n2-calculator/index.js add 12 8

Available operations: `add`, `subtract`, `multiply`, `divide`, and `average`.

![N2 calculator operations and error messages](set1/n2-calculator/screenshots/output-operation.png)

### N3 – File Manager

List the sample files, then read the contents of `notes.txt`.

    node set1/n3-file-manager/index.js list
    node set1/n3-file-manager/index.js read notes.txt

Available commands: `create`, `read`, `update`, `delete`, and `list`.

![N3 file list output](set1/n3-file-manager/screenshots/list-file.png)

### N4 – Basic HTTP Server

A Node.js HTTP server that serves Home, About, and Contact pages and returns 404 for unknown URLs.

Run from the repository root: `node set2/n4-server/server.js`

![N4 home page](set2/n4-server/screenshots/home.png)

### N5 – REST-style API

Run `node set2/n5-api/server.js` from the repository root.
Open `http://localhost:8001/api/students` to view all students.

![N5 GET request showing all students](set2/n5-api/screenshots/get-all.png)

### N6 – Middleware and API Testing

Run `node set2/n6-middleware/server.js` from the repository root.
Use Postman to test the student endpoints at `http://localhost:8002/api/students`.

![N6 terminal showing the request logger](set2/n6-middleware/screenshots/06-logger.png)