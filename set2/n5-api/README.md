# N5 – Student REST API

This API manages student records using Node.js and the built-in HTTP module.
It starts with three students stored in an array. Restarting the server restores the original records.

## How to Run

From the repository root, run `node set2/n5-api/server.js`.
Open `http://localhost:8001/api/students` to view the students.

## Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Returns all students with status 200. |
| GET | `/api/students/:id` | Returns one student with status 200, or 404 if the ID does not exist. |
| POST | `/api/students` | Adds a student from the JSON body and returns the new record with status 201. |
| PUT | `/api/students/:id` | Updates the student's name and course and returns the updated record with status 200. |
| DELETE | `/api/students/:id` | Removes the student and returns a JSON confirmation with status 200. |

Replace `:id` with an actual student ID, such as `/api/students/2`.
For POST and PUT, send a JSON body such as `{"name":"Lara Santos","course":"BSIT"}`.