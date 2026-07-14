# 📝 Blog REST API

A RESTful Blog API built with **Node.js**, **PostgreSQL**, and the native **HTTP module**. This project allows users to register, log in, create blog posts, comment on posts, and retrieve data through RESTful endpoints.

This project was built to strengthen my backend development skills by implementing authentication, relational databases, SQL queries, and API design without using Express.

---

## 🚀 Features

### 👤 User Management

* Register a new user
* Login with email and password
* View all users
* View a single user by ID

### 📝 Posts

* Create a new blog post
* View all posts
* View a single post
* Update a post


### 💬 Comments

* Add comments to a post
* View all comments for a specific post

### 🔐 Authentication

* Password hashing using **bcrypt**
* Secure login system

---

## 🛠 Tech Stack

* Node.js
* JavaScript (ES Modules)
* PostgreSQL
* Native HTTP Module
* SQL
* bcrypt
* dotenv

---

## 📂 Project Structure

```text
.
├── controllers/
├── routes/ 
├── utils/
├── .env
├── server.js
└── package.json
```

---

## 📌 API Endpoints

### Users

| Method | Endpoint     | Description         |
| ------ | ------------ | ------------------- |
| POST   | `/users`     | Register a new user |
| POST   | `/login`     | Login user          |
| GET    | `/users`     | Get all users       |
| GET    | `/users/:id` | Get a single user   |

---

### Posts

| Method | Endpoint     | Description       |
| ------ | ------------ | ----------------- |
| POST   | `/posts`     | Create a new post |
| GET    | `/posts`     | Get all posts     |
| GET    | `/posts/:id` | Get a single post |


---

### Comments

| Method | Endpoint              | Description                 |
| ------ | --------------------- | --------------------------- |
| POST   | `/posts/:id/comments` | Add a comment to a post     |
| GET    | `/posts/:id/comments` | Get all comments for a post |

---

## 🗄 Database Design

This project uses a relational PostgreSQL database with three main tables:

* **Users**
* **Posts**
* **Comments**

Relationships:

* One user can create many posts.
* One user can write many comments.
* One post can have many comments.

---

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/blog-rest-api.git
```

Navigate into the project:

```bash
cd blog-rest-api
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
DB_USER=your_username
DB_PASSWORD=your_password
DB_NAME=blog_database
DB_HOST=localhost
DB_PORT=5432
```

Start the server:

```bash
npm start
```

---

## 📚 What I Learned

This project helped me practice:

* REST API development
* PostgreSQL database design
* SQL CRUD operations
* One-to-Many relationships
* Password hashing with bcrypt
* Environment variables
* HTTP request handling
* Backend project organization
* Debugging Node.js applications

---

## 🚀 Future Improvements

* JWT Authentication
* Authorization (users can edit/delete only their own posts)
* Like system
* Categories and tags
* Pagination
* Search posts
* File/image uploads
* API documentation
* Unit testing

---

## 👨‍💻 Author

**Khizar**

Backend Developer | Learning by Building 🚀

### Current Learning Roadmap

* TypeScript
* Express.js
* JWT Authentication
* Prisma ORM
* Scalable Backend Architecture
* Docker
