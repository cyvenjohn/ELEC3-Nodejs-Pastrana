// Full name: Cyven John J. Pastrana
// Section: IV BSIT - A
// Activity: N4 - Basic HTTP Server
// Date: December 5, 2026

const http = require("node:http");
const port = 8000;
const fullName = "Cyven John J. Pastrana";
const section = "IV BSIT - A";

const server = http.createServer((req, res) => {
  const path = new URL(req.url, "http://localhost").pathname;

  if (path === "/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    return res.end(`<h1>${fullName}</h1><p>Section: ${section}</p>`);
  }

  if (path === "/about") {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  return res.end(`
    <h1>About Me</h1>
    <p>My name is ${fullName}. I am a BSIT student at Pangasinan State University.</p>
    <p>I enjoy designing interfaces and learning how web applications work.</p>
  `);
}

if (path === "/contact") {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  return res.end(`
    <h1>Contact</h1>
    <p>${fullName}</p>
    <p>For class-related questions, you can reach me through our class group chat.</p>
  `);
}

  // An unknown path gets a 404 response.
  res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
  res.end(`<h1>Page not found</h1>`);
});

server.listen(port, () => {
  console.log(`N4 server running at http://localhost:${port}`);
});