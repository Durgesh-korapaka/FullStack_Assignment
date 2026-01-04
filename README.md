# 📚 Course Management Application (MERN + SQLite)

A full-stack Course Management Application built using **React, Node.js, Express, and SQLite**.  
The application supports **user authentication (JWT)** and **CRUD operations on courses** with a clean and responsive UI.

---

## 🚀 Tech Stack

### Frontend
- React (Create React App)
- React Router DOM
- Axios
- Bootstrap

### Backend
- Node.js
- Express.js
- SQLite
- JWT (JSON Web Token)
- bcryptjs
- Joi (validation)

---

## ✨ Features

### 🔐 Authentication
- User Registration
- User Login
- Password hashing using bcrypt
- JWT-based authentication
- Logout functionality

### 📚 Course Management (CRUD)
- Create a new course
- View all courses
- Delete a course
- Protected routes (only logged-in users can access courses)

### 🎨 UI
- Clean & responsive design using Bootstrap
- Navbar with Logout option
- User-friendly forms and layouts

---

## 📁 Project Structure

```
fullstack_assignment/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── app.js
│   │   └── server.js
│   └── database.sqlite
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── services/
│   │   ├── App.js
│   │   └── index.js
│
└── README.md
```

---

## ⚙️ How to Run Locally

### 1️⃣ Clone the Repository
```bash
git clone <your-github-repo-url>
cd fullstack_assignment
```

---

### 2️⃣ Backend Setup

```bash
cd backend
npm install
node src/server.js
```

Backend will run at:
```
http://localhost:5000
```

---

### 3️⃣ Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm start
```

Frontend will run at:
```
http://localhost:3000
```

---

## 🔄 Application Flow

1. Register a new user  
2. Login with registered credentials  
3. JWT token is stored in browser  
4. Access Courses page  
5. Add / View / Delete courses  
6. Logout clears authentication token  

---

## 🧪 API Endpoints

### Auth
- `POST /api/auth/register` – Register user
- `POST /api/auth/login` – Login user

### Courses (Protected)
- `GET /api/courses` – Get all courses
- `POST /api/courses` – Create course
- `DELETE /api/courses/:id` – Delete course

---

## 📸 Screenshots

- Register Page  
- Login Page  
- Courses Page  
- Navbar with Logout  

(Add screenshots here)

---

## 🎯 Highlights

- Secure authentication using JWT
- Clean backend architecture
- SQLite database with proper constraints
- Frontend & backend fully integrated
- Assignment-ready & interview-ready project

---

## 👨‍💻 Author

**Durgeswara Rao Korapaka**  
Full Stack Developer (MERN)

---

## ✅ Submission Ready

✔ Backend completed  
✔ Frontend completed  
✔ UI enhanced  
✔ README added  
