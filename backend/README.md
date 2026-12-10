# Osumare Task Management API

## Project Overview
This is a simple RESTful API built using Node.js and Express.js to manage tasks.

Tasks are stored temporarily in an in-memory array. No database is used.

## Technologies Used
- Node.js
- Express.js
- JavaScript

## Installation

1. Open the backend folder in the terminal.
2. Install dependencies:

```bash
npm install
```

## Start the Server

```bash
node server.js
```

Server runs at:

`http://localhost:5000`

## API Endpoints

### 1. Get All Tasks
- Method: GET
- URL: `/tasks`
- Success Status: 200

### 2. Get Task by ID
- Method: GET
- URL: `/tasks/:id`
- Success Status: 200
- If task is not found: 404

### 3. Create a Task
- Method: POST
- URL: `/tasks`
- Required fields: `title`, `description`
- Success Status: 201
- Invalid input: 400

Sample request:

```json
{
  "title": "Learn Node.js",
  "description": "Complete assignment"
}
```

### 4. Update a Task
- Method: PUT
- URL: `/tasks/:id`
- Required fields: `title`, `description`
- Success Status: 200
- If task is not found: 404
- Invalid input: 400

Sample request:

```json
{
  "title": "Learn Express.js",
  "description": "Updated task description"
}
```

### 5. Delete a Task
- Method: DELETE
- URL: `/tasks/:id`
- Success Status: 200
- If task is not found: 404

## Error Handling

The API returns appropriate HTTP status codes:
- 200: Successful request
- 201: Task created successfully
- 400: Invalid input
- 404: Task not found

## Storage

Tasks are stored in an in-memory array. Data is lost when the server restarts.