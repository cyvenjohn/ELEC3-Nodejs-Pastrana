// Name: Cyven John J. Pastrana
// Section: IV-BSIT A
// Activity: N5 - REST-style API
// Date: December 5, 2026

const http = require("node:http");
const port = 8001;

// Each student has a unique ID that the API uses for lookups.
const students = [
  { id: 1, name: "Cyven John J. Pastrana", course: "BSIT" },
  { id: 2, name: "Henesty De Guzman", course: "BSCS" },
  { id: 3, name: "Jecelle Pastrana", course: "BSIT" }
];

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8"
  });
  res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
  const pathname = new URL(req.url, "http://localhost").pathname;

  // GET the entire collection.
  if (req.method === "GET" && pathname === "/api/students") {
    return sendJson(res, 200, students);
  }

  // Match a student URL such as /api/students/2.
  const studentRoute = pathname.match(/^\/api\/students\/(\d+)$/);

  if (req.method === "GET" && studentRoute) {
    const id = Number(studentRoute[1]);
    const student = students.find((item) => item.id === id);

    if (!student) {
      return sendJson(res, 404, { message: "Student not found" });
    }

    return sendJson(res, 200, student);
  }

  return sendJson(res, 404, { message: "Endpoint not found" });
});

server.listen(port, () => {
  console.log(`N5 Student API running at http://localhost:${port}/api/students`);
});