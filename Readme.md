
# 📚 Books REST API (Node.js + Express)

A simple in-memory REST API for managing books using Node.js and Express. Supports full CRUD (Create, Read, Update, Delete) operations. No database required — data is stored temporarily in memory.

---

## 🚀 Features

- Get all books (`GET /books`)
- Add a new book (`POST /books`)
- Update a book by ID (`PUT /books/:id`)
- Delete a book by ID (`DELETE /books/:id`)
- Welcome message on root (`GET /`)

---

## 🛠️ Tools & Technologies

- Node.js
- Express.js
- Postman (for testing)
- VS Code (IDE)

---

## 📁 Project Structure

books-api/
│
├── index.js # Main server file
├── package.json # Project metadata and dependencies
├── node_modules/ # Installed packages

Preview
![alt text](<Screenshot 2025-08-07 190143.png>)


## 📦 Setup Instructions

1. **Clone the project or create a folder**
   ```bash
   mkdir books-api
   cd books-api


   npm init -y

npm install express

Create index.js
Add the complete API code inside index.js

Run the server
node index.js


Server running at
http://localhost:3000

 Testing with Postman
Open Postman

Use different HTTP methods (GET, POST, PUT, DELETE)

Test using http://localhost:3000/books

