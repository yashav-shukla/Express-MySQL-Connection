<p align="center">
  <h1 align="center">Express MySQL Connection</h1>
</p>

<p align="center">
  <strong>🚀 Project: Express-MySQL-Connection</strong>
</p>

<p align="center">
  A simple Node.js application demonstrating how to connect an Express.js server with a MySQL database using the mysql2 package.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-Backend-green?style=for-the-badge&logo=node.js" />
  <img src="https://img.shields.io/badge/Express.js-Framework-black?style=for-the-badge&logo=express" />
  <img src="https://img.shields.io/badge/MySQL-Database-blue?style=for-the-badge&logo=mysql" />
  <img src="https://img.shields.io/badge/Status-Learning-orange?style=for-the-badge" />
</p>

---

## 📌 Project Overview

This project demonstrates how to establish a connection between an **Express.js application** and a **MySQL database** using the **mysql2** package.

The application connects to a local MySQL server and verifies the database connection before starting the Express server.

---

## ✨ Features

* Express.js server setup
* MySQL database connection using mysql2
* Database connectivity testing
* Connection status logging
* Beginner-friendly backend project
* Clean and simple project structure

---

## 🛠 Tech Stack

* Node.js
* Express.js
* MySQL
* MySQL2
* JavaScript

---

## 📁 Project Structure

```text
Express-MySQL-Connection
│
├── node_modules
├── app.js
├── db.js
├── package.json
└── README.md
```

---

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/yashavshukla/Express-MySQL-Connection.git
```

Navigate to the project directory:

```bash
cd Express-MySQL-Connection
```

Install dependencies:

```bash
npm install
```

---

## 🗄 Database Configuration

Update your MySQL credentials in `db.js`:

```javascript
const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "your_password",
    database: "expressdb"
});
```

Make sure:

* MySQL Server is running
* Database `expressdb` exists
* Credentials are correct

---

## ▶️ Run the Server

Start the application:

```bash
node app.js
```

The server will start at:

```text
http://localhost:3000
```

---

## 📸 Example Output

Successful database connection:

```bash
Connected to MySQL Database Successfully!
Server is running on port 3000
```

If connection fails:

```bash
Database Connection Failed
```

---

## 🎯 Learning Objectives

* Understand how Express.js works
* Learn MySQL database connectivity in Node.js
* Use the mysql2 package
* Manage database configurations
* Build a foundation for CRUD applications

---

## 🚀 Future Improvements

* Add CRUD operations
* Build REST APIs
* Use MySQL connection pooling
* Add environment variables with dotenv
* Implement authentication
* Integrate Sequelize ORM

---

## 👨‍💻 Author

**Yashav Shukla**

- GitHub: [@yashavshukla](https://github.com/yashavshukla)

---

## ⭐ Support

If you found this project helpful, consider giving it a **Star ⭐** on GitHub.

Happy Coding! 🚀
