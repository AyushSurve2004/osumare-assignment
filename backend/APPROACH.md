# Approach Report – Task Management API

## 1. Introduction
The objective of this project is to develop a basic RESTful API for managing tasks using Node.js and Express.js.

## 2. Technologies Used
- Node.js – JavaScript runtime environment.
- Express.js – To create API routes and handle HTTP requests.
- JavaScript – To implement the application logic.

## 3. Implementation Approach
An in-memory array is used to store task data. Each task contains:
- ID
- Title
- Description
- Completed status

A unique ID is assigned to every newly created task.

## 4. CRUD Operations
The API supports the following operations:

- Create: Adds a new task using POST.
- Read: Retrieves all tasks or a specific task using GET.
- Update: Modifies an existing task using PUT.
- Delete: Removes a task using DELETE.

## 5. Validation and Error Handling
The API checks whether title and description are provided when creating or updating a task.

Appropriate HTTP status codes are returned:
- 200 for successful operations.
- 201 when a task is created.
- 400 when required fields are missing.
- 404 when a task is not found.

## 6. Testing
The API endpoints were tested using PowerShell HTTP requests.

The following operations were tested:
- Creating a task.
- Retrieving all tasks.
- Retrieving a task by ID.
- Updating a task.
- Deleting a task.
- Validating missing title and description.

## 7. Conclusion
The project successfully implements the required task management operations using Node.js and Express.js. The application uses simple in-memory storage without requiring a database.