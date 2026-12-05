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

let nextId = Math.max(...students.map((student) => student.id)) + 1;

async function readStudentBody(req) {
  let body = "";
  req.setEncoding("utf8");

  for await (const chunk of req) {
    body += chunk;
  }

  const data = JSON.parse(body);

  if (
    typeof data?.name !== "string" ||
    typeof data?.course !== "string" ||
    !data.name.trim() ||
    !data.course.trim()
  ) {
    throw new Error("Name and course are required.");
  }

  return { name: data.name.trim(), course: data.course.trim() };
}

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8"
  });
  res.end(JSON.stringify(data));
}

const server = http.createServer(async (req, res) => {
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

  // POST creates a student. PUT updates the student identified by the URL.
const isCreate = req.method === "POST" && pathname === "/api/students";
const isUpdate = req.method === "PUT" && studentRoute;

if (isCreate || isUpdate) {
  let details;

  try {
    details = await readStudentBody(req);
  } catch {
    return sendJson(res, 400, {
      message: "Send valid JSON with a non-empty name and course."
    });
  }

  if (isCreate) {
    const student = { id: nextId, ...details };
    nextId += 1;
    students.push(student);
    return sendJson(res, 201, student);
  }

  const id = Number(studentRoute[1]);
  const student = students.find((item) => item.id === id);

  if (!student) {
    return sendJson(res, 404, { message: "Student not found" });
  }

  student.name = details.name;
  student.course = details.course;
  return sendJson(res, 200, student);
}

// DELETE removes the student identified by the URL.
if (req.method === "DELETE" && studentRoute) {
  const id = Number(studentRoute[1]);
  const index = students.findIndex((item) => item.id === id);

  if (index === -1) {
    return sendJson(res, 404, { message: "Student not found" });
  }

  students.splice(index, 1);
  return sendJson(res, 200, { message: "Student deleted", id });
}

  return sendJson(res, 404, { message: "Endpoint not found" });
});

server.listen(port, () => {
  console.log(`N5 Student API running at http://localhost:${port}/api/students`);
});