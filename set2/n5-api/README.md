
# N5 - REST-style API

Name: Alex Miguel Santos
Section: IV-BSIT
Activity: N5 - REST-style API

## Description

This project is a basic REST-style API using Node.js
and the built-in HTTP module.

It manages student records using an in-memory array.

## Server

Port: 8000

URL: http://localhost:8000

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/students | Get all students |
| GET | /api/students/1 | Get a student by ID |
| POST | /api/students | Add a new student |
| PUT | /api/students/1 | Update a student |
| DELETE | /api/students/1 | Delete a student |

## Status Codes

- 200 - Successful request
- 201 - Student successfully created
- 400 - Invalid request or missing required fields
- 404 - Student or endpoint not found

## How to Run

1. Open the terminal.
2. Navigate to the n5-api folder.
3. Run node server.js.
4. Use Postman or Thunder Client to test the endpoints.

## Sample POST Request

{
    "name": "Sam Lee",
    "course": "BSIT"
}

## Important Note

Student records are stored in an in-memory array.
Changes will reset when the server restarts.
