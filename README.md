# 📝 Permalist –  To-Do List Web App

🚀 A multi-user to-do list application built with **Node.js, Express.js, PostgreSQL, and EJS**



\

---

## 📌 Overview

Permalist is a ** Task management web application** where each user maintains three kinds of to-do list i.e Today , This Month , This Year .

Tasks remain stored permanently using PostgreSQL.

---

## ✨ Features

✅ Add Tasks
✏️ Edit Existing Tasks
🗑️ Delete Tasks
💾 Persistent Database Storage
⚡ Dynamic Rendering using EJS

---

## 🛠️ Tech Stack

| Technology | Purpose         |
| ---------- | --------------- |
| Node.js    | Backend Runtime |
| Express.js | Server          |
| PostgreSQL | Database        |
| EJS        | Templates       |
| HTML/CSS   | Frontend        |

---

## 📂 Project Structure

```plaintext
Permalist/
│
├── public/
│   ├── assets/
│
├── views/
│   ├── index.ejs
│   ├── partials/
│
├── index.js
├── package.json
├── README.md
```

---

## ⚙️ Installation

Clone repository:

```bash
git clone <your-repo-url>
```
Install dependencies:

```bash
npm install
```

Start server:

```bash
nodemon index.js
```

Open:

```plaintext
http://localhost:3000
```

---

## 🗄️ Database Setup

Create database:

```sql
CREATE DATABASE Permalist;
```

Create table:

```sql
CREATE TABLE items(
 id SERIAL PRIMARY KEY,
 title TEXT
);
```

---

## 🚀 Future Improvements

* User Authentication
* Dark Mode
* Task Priority
* Deadline Notifications
* Mobile Responsive Design

---

## 👩‍💻 Author

**Ankita Kushwaha**

BTech • NIT Silchar
Exploring Full Stack Web Development 🚀
