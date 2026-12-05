
const http = require("http");

let students = [
    { id: 1, name: "Alex Santos", course: "BSIT" },
    { id: 2, name: "Jamie Cruz", course: "BSIT" },
    { id: 3, name: "Taylor Reyes", course: "BSIT" }
];

function sendJson(res, status, data) {
    res.writeHead(status, {
        "Content-Type": "application/json; charset=utf-8"
    });
    res.end(JSON.stringify(data));
}

function readBody(req) {
    return new Promise((resolve, reject) => {
        let body = "";

        req.on("data", chunk => body += chunk);

        req.on("end", () => {
            try {
                resolve(body ? JSON.parse(body) : {});
            } catch (error) {
                reject(new Error("Request body must be valid JSON."));
            }
        });

        req.on("error", reject);
    });
}

const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, "http://localhost:8000");
    const parts = url.pathname.split("/").filter(Boolean);

    if (parts[0] !== "api" || parts[1] !== "students") {
        return sendJson(res, 404, {
            message: "Endpoint not found"
        });
    }

    if (req.method === "GET" && parts.length === 2) {
        return sendJson(res, 200, students);
    }

    if (req.method === "GET" && parts.length === 3) {
        const item = students.find(s => s.id === Number(parts[2]));

        return item
            ? sendJson(res, 200, item)
            : sendJson(res, 404, { message: "Student not found" });
    }

    if (req.method === "POST" && parts.length === 2) {
        try {
            const body = await readBody(req);

            if (!body.name || !body.course) {
                return sendJson(res, 400, {
                    message: "name and course are required"
                });
            }

            const item = {
                id: Math.max(0, ...students.map(s => s.id)) + 1,
                name: body.name,
                course: body.course
            };

            students.push(item);

            return sendJson(res, 201, item);

        } catch (error) {
            return sendJson(res, 400, {
                message: error.message
            });
        }
    }

    if (req.method === "PUT" && parts.length === 3) {
        const item = students.find(s => s.id === Number(parts[2]));

        if (!item) {
            return sendJson(res, 404, {
                message: "Student not found"
            });
        }

        try {
            const body = await readBody(req);

            item.name = body.name ?? item.name;
            item.course = body.course ?? item.course;

            return sendJson(res, 200, item);

        } catch (error) {
            return sendJson(res, 400, {
                message: error.message
            });
        }
    }

    if (req.method === "DELETE" && parts.length === 3) {
        const index = students.findIndex(
            s => s.id === Number(parts[2])
        );

        if (index === -1) {
            return sendJson(res, 404, {
                message: "Student not found"
            });
        }

        const removed = students.splice(index, 1)[0];

        return sendJson(res, 200, {
            message: "Student deleted",
            student: removed
        });
    }

    return sendJson(res, 404, {
        message: "Route not found"
    });
});

server.listen(8000, () => {
    console.log("Students API running at http://localhost:8000");
});
