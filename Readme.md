# FIRST_CRUD_API

A simple web application demonstrating CRUD (Create, Read, Update, Delete) operations using Node.js and Express.

## 📋 Table of Contents

- [About](#about)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Usage Examples](#usage-examples)
- [License](#license)

## 🎯 About

FIRST_CRUD_API is a beginner-friendly project that demonstrates the implementation of a RESTful API with full CRUD functionality. This project was my first API, built to showcase my basic understanding of backend services with Node.js and Express.

## ✨ Features

- ✅ Create new records
- ✅ Read/Retrieve existing records
- ✅ Update existing records
- ✅ Delete records
- ✅ RESTful API design
- ✅ Easy to understand code structure

## 🛠️ Technologies Used

- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **JavaScript** - Programming language

## 📁 Project Structure

```
FIRST_CRUD_API/
├── public/          # Static files (HTML, CSS, client-side JS)
├── src/             # Source code
├── index.js         # Main application entry point
├── package.json     # Project dependencies and scripts
├── package-lock.json
└── .gitignore       # Git ignore rules
```

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (version 12 or higher)
- [npm](https://www.npmjs.com/) (comes with Node.js)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/eunice-alswell/FIRST_CRUD_API.git
```

2. Navigate to the project directory:
```bash
cd FIRST_CRUD_API
```

3. Install dependencies:
```bash
npm install
```

### Running the Application

Start the server:
```bash
npm start
```

The application should now be running on `http://localhost:3000` (or the port specified in your configuration).
Set `DBLINK` to your MongoDB connection string before starting the server. `PORT` is optional and defaults to `3000`.

The `npm start` script uses Nodemon to restart the server when files change.

## 🔌 API Endpoints

The API provides the following user endpoints:

### Create a user
```http
POST /api/user/new
Content-Type: application/json

{
  "username": "sampleuser",
  "email": "sample@example.com",
  "password": "securepassword"
}
```

The response contains the new user (without its password); use its `_id` for updates and deletes.

### Find a user by username
```http
GET /api/user/username?username=sampleuser
```

### Update a user
```http
PUT /api/user/update/:id
Content-Type: application/json

{
  "email": "updated@example.com"
}
```

Only the supplied `username`, `email`, and `password` fields are updated. Passwords are hashed before being stored.

### Delete a user
```http
DELETE /api/user/delete/:id
```

## 💡 Usage Examples

### Using cURL

**Create a new user:**
```bash
curl -X POST http://localhost:3000/api/user/new \
  -H "Content-Type: application/json" \
  -d '{"username":"sampleuser","email":"sample@example.com","password":"securepassword"}'
```

**Find a user by username:**
```bash
curl "http://localhost:3000/api/user/username?username=sampleuser"
```

**Update a user (replace `USER_ID` with the returned `_id`):**
```bash
curl -X PUT http://localhost:3000/api/user/update/USER_ID \
  -H "Content-Type: application/json" \
  -d '{"email":"updated@example.com"}'
```

**Delete a user:**
```bash
curl -X DELETE http://localhost:3000/api/user/delete/USER_ID
```

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Eunice Alswell**

- GitHub: [@eunice-alswell](https://github.com/eunice-alswell)

If you found this project helpful, please consider giving it a star!
