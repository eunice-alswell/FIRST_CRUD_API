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

For development with auto-restart:
```bash
npm run dev
```

## 🔌 API Endpoints

The API provides the following endpoints:

### Create
```http
POST /api/items
Content-Type: application/json

{
  "name": "Item name",
  "description": "Item description"
}
```

### Read All
```http
GET /api/items
```

### Read One
```http
GET /api/items/:id
```

### Update
```http
PUT /api/items/:id
Content-Type: application/json

{
  "name": "Updated name",
  "description": "Updated description"
}
```

### Delete
```http
DELETE /api/items/:id
```

## 💡 Usage Examples

### Using cURL

**Create a new item:**
```bash
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{"name":"Sample Item","description":"This is a sample item"}'
```

**Get all items:**
```bash
curl http://localhost:3000/api/items
```

**Get a specific item:**
```bash
curl http://localhost:3000/api/items/1
```

**Update an item:**
```bash
curl -X PUT http://localhost:3000/api/items/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated Item","description":"Updated description"}'
```

**Delete an item:**
```bash
curl -X DELETE http://localhost:3000/api/items/1
```

### Using JavaScript/Fetch

```javascript
// Create
fetch('http://localhost:3000/api/items', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'New Item',
    description: 'Item description'
  })
})
.then(response => response.json())
.then(data => console.log(data));

// Read
fetch('http://localhost:3000/api/items')
  .then(response => response.json())
  .then(data => console.log(data));

// Update
fetch('http://localhost:3000/api/items/1', {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Updated Item',
    description: 'Updated description'
  })
})
.then(response => response.json())
.then(data => console.log(data));

// Delete
fetch('http://localhost:3000/api/items/1', {
  method: 'DELETE'
})
.then(response => response.json())
.then(data => console.log(data));
```

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Eunice Alswell**

- GitHub: [@eunice-alswell](https://github.com/eunice-alswell)

If you found this project helpful, please consider giving it a star!
