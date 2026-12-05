// Name: Ian Geofrey P. Sangalang | Section: IV-BSIT B | Activity: N6 | Date: 2026-11-27

const http = require("http");

let students = [
    { id: 1, name: "Alex Santos", course: "BSIT" },
    { id: 2, name: "Jamie Cruz", course: "BSIT" },
    { id: 3, name: "Taylor Reyes", course: "BSIT" }
];

function logger(req, res, next) {
    console.log(`${req.method} ${req.url} - ${new Date().toISOString()}`);
    next();
}

function jsonHeader(req, res, next) {
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    next();
}

function sendJson(res, status, data) {
    res.writeHead(status);
    res.end(JSON.stringify(data));
}

function readBody(req) {
    return new Promise((resolve, reject) => {
        let body = "";
        req.on("data", chunk => body += chunk);
        req.on("end", () => {
            try {
                resolve(body ? JSON.parse(body) : {});
            } catch {
                reject(new Error("Request body must be valid JSON."));
            }
        });
        req.on("error", reject);
    });
}

async function routes(req, res) {
    const url = new URL(req.url, "http://localhost:8000");
    const parts = url.pathname.split("/").filter(Boolean);

    if (parts[0] !== "api" || parts[1] !== "students") {
        return sendJson(res, 404, { message: "Endpoint not found" });
    }

    if (req.method === "GET" && parts.length === 2) {
        return sendJson(res, 200, students);
    }

    if (req.method === "GET" && parts.length === 3) {
        const item = students.find(student => student.id === Number(parts[2]));
        return item
            ? sendJson(res, 200, item)
            : sendJson(res, 404, { message: "Student not found" });
    }

    if (req.method === "POST" && parts.length === 2) {
        try {
            const body = await readBody(req);
            if (!body.name || !body.course) {
                return sendJson(res, 400, { message: "name and course are required" });
            }
            const item = {
                id: Math.max(0, ...students.map(student => student.id)) + 1,
                name: body.name,
                course: body.course
            };
            students.push(item);
            return sendJson(res, 201, item);
        } catch (error) {
            return sendJson(res, 400, { message: error.message });
        }
    }

    if (req.method === "PUT" && parts.length === 3) {
        const item = students.find(student => student.id === Number(parts[2]));
        if (!item) {
            return sendJson(res, 404, { message: "Student not found" });
        }
        try {
            const body = await readBody(req);
            item.name = body.name ?? item.name;
            item.course = body.course ?? item.course;
            return sendJson(res, 200, item);
        } catch (error) {
            return sendJson(res, 400, { message: error.message });
        }
    }

    if (req.method === "DELETE" && parts.length === 3) {
        const index = students.findIndex(student => student.id === Number(parts[2]));
        if (index === -1) {
            return sendJson(res, 404, { message: "Student not found" });
        }
        const removed = students.splice(index, 1)[0];
        return sendJson(res, 200, { message: "Student deleted", student: removed });
    }

    return sendJson(res, 404, { message: "Route not found" });
}

function runMiddleware(req, res, stack, finalHandler) {
    let index = 0;

    function next() {
        const middleware = stack[index++];
        if (middleware) {
            middleware(req, res, next);
        } else {
            finalHandler(req, res);
        }
    }

    next();
}

const server = http.createServer((req, res) => {
    runMiddleware(req, res, [logger, jsonHeader], routes);
});

server.listen(8000, () => {
    console.log("N6 API running at http://localhost:8000");
});
