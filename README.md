# Task Management API

A RESTful API for managing tasks built with **Node.js**, **Express.js**, **MySQL**, and **JWT Authentication**.

## Features

* User Registration
* User Login
* JWT Authentication
* Create Task
* Get All Tasks
* Get Task By ID
* Update Task
* Delete Task
* MySQL Database
* RESTful API
* Postman Testing

---

## Tech Stack

* Node.js
* Express.js
* MySQL
* JWT (jsonwebtoken)
* bcrypt
* dotenv
* cors
* Postman

---

## Project Structure

```text
task-management-api
│
├── config
│   └── db.js
│
├── controllers
│   ├── authController.js
│   └── taskController.js
│
├── middleware
│   └── authMiddleware.js
│
├── routes
│   ├── authRoutes.js
│   └── taskRoutes.js
│
├── .env
├── package.json
└── server.js
```

---

## Database Setup

### Create Database

```sql
CREATE DATABASE task_management;
USE task_management;
```

### Create Users Table

```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Create Tasks Table

```sql
CREATE TABLE tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status ENUM('pending','completed') DEFAULT 'pending',
    user_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/your-username/task-management-api.git
```

### Navigate to Project

```bash
cd task-management-api
```

### Install Dependencies

```bash
npm install
```

### Create .env File

```env
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=task_management

JWT_SECRET=mysecretkey
```

### Run Server

```bash
npm run dev
```

Server will start at:

```text
http://localhost:5000
```

---

## API Endpoints

### Authentication

#### Register

```http
POST /api/auth/register
```

Body:

```json
{
  "username": "hieu",
  "email": "hieu@gmail.com",
  "password": "123456"
}
```

#### Login

```http
POST /api/auth/login
```

Body:

```json
{
  "email": "hieu@gmail.com",
  "password": "123456"
}
```

Response:

```json
{
  "token": "jwt_token_here"
}
```

---

### Tasks

#### Create Task

```http
POST /api/tasks
```

#### Get All Tasks

```http
GET /api/tasks
```

#### Get Task By ID

```http
GET /api/tasks/:id
```

#### Update Task

```http
PUT /api/tasks/:id
```

#### Delete Task

```http
DELETE /api/tasks/:id
```

---

## Authorization

Include JWT token in request headers:

```http
Authorization: Bearer YOUR_TOKEN
```

---

## Postman Testing

Import your Postman Collection and test all endpoints:

* Register
* Login
* Create Task
* Get Tasks
* Get Task By ID
* Update Task
* Delete Task

---

## Author

Nguyen Hieu

Backend Developer (Node.js)
