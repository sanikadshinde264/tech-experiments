# 🎓 Student Management System

A full-stack **Student Management System** developed using **React, Node.js, Express.js, and MongoDB**. The system allows administrators to securely manage student records through a simple and user-friendly interface.

---

## ✨ Features

### 🔐 Admin Authentication

* 🔑 Admin login with email and password
* 🛡️ JWT-based authentication
* 🔒 Protected routes
* 🔐 Secure authentication middleware
* 🚪 Logout functionality

### 👨‍🎓 Student Management

* ➕ Add new students
* 👀 View all students
* ✏️ Update student information
* 🗑️ Delete student records
* 📄 View complete student details
* 🔍 Search and manage student records

### 📝 Student Information

The system stores:

* 🆔 Student ID
* 👤 Full Name
* 📧 Email
* 📱 Mobile Number
* 🎂 Date of Birth
* ⚧️ Gender
* 🎓 Course
* 🏢 Department
* 📚 Year
* 📅 Enrollment Date
* 🏠 Address
* 🌆 City
* 🗺️ State

### 🚀 Additional Features

* 📑 Pagination for student records
* ✅ Form validation
* 🔔 Toast notifications
* 🔒 Protected dashboard
* 📱 Responsive user interface
* 🔗 REST API integration
* 🗄️ MongoDB database integration

---

## 🛠️ Technology Stack

### 💻 Frontend

* ⚛️ React.js
* ⚡ Vite
* 🟨 JavaScript
* 🌐 HTML5
* 🎨 CSS3
* 🔄 Axios
* 🧭 React Router

### ⚙️ Backend

* 🟢 Node.js
* 🚂 Express.js
* 🔗 REST API
* 🔑 JWT Authentication
* 🔐 bcryptjs

### 🗄️ Database

* 🍃 MongoDB
* 🐍 Mongoose

### 🔧 Development Tools

* 💻 Visual Studio Code
* 🐙 Git
* 🐱 GitHub
* 🔄 Nodemon

---

## 📂 Project Structure

```text
student-management/
│
├── 📁 backend/
│   ├── 📁 config/
│   │   └── db.js
│   │
│   ├── 📁 controllers/
│   │   ├── authController.js
│   │   └── studentController.js
│   │
│   ├── 📁 middleware/
│   │   ├── asyncHandler.js
│   │   ├── authMiddleware.js
│   │   ├── errorMiddleware.js
│   │   └── validateObjectId.js
│   │
│   ├── 📁 models/
│   │   ├── Admin.js
│   │   └── Student.js
│   │
│   ├── 📁 routes/
│   │   ├── authRoutes.js
│   │   └── studentRoutes.js
│   │
│   ├── seedAdmin.js
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── 📁 frontend/
│   ├── 📁 src/
│   │   ├── 📁 components/
│   │   │   ├── Pagination.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── ToastProvider.jsx
│   │   │
│   │   ├── 📁 context/
│   │   │   └── AuthContext.jsx
│   │   │
│   │   ├── 📁 pages/
│   │   │   └── Login.jsx
│   │   │
│   │   ├── 📁 services/
│   │   │   ├── api.js
│   │   │   ├── authService.js
│   │   │   └── studentService.js
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── package.json
│   └── vite.config.js
│
└── 📄 README.md
```

---

## 🚀 How to Run the Project

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/sanikadshinde264/tech-experiments.git
```

Navigate to the project:

```bash
cd tech-experiments/React/student-management
```

---

## ⚙️ Backend Setup

Open a terminal and navigate to the backend:

```bash
cd backend
```

### 📦 Install Dependencies

```bash
npm install
```

### 🔑 Configure Environment Variables

Create a `.env` file inside the `backend` folder:

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=1d

ADMIN_NAME=Admin
ADMIN_EMAIL=admin@gmail.com
ADMIN_PASSWORD=your_admin_password
```

> ⚠️ **Important:** Never upload your `.env` file to GitHub.

### ▶️ Start the Backend

For development:

```bash
npm run dev
```

Or:

```bash
npm start
```

Backend:

```text
http://localhost:5000
```

---

## 👤 Create Admin Account

If the project uses the admin seed script, run:

```bash
node seedAdmin.js
```

This creates the administrator account using the credentials configured in `.env`.

---

## 💻 Frontend Setup

Open another terminal:

```bash
cd frontend
```

### 📦 Install Dependencies

```bash
npm install
```

### ▶️ Start the Frontend

```bash
npm run dev
```

Frontend:

```text
http://localhost:5173
```

---

## 🔄 Application Flow

```text
        👤 Admin
           │
           ▼
      🔐 Login
           │
           ▼
   🔑 JWT Authentication
           │
           ▼
   🏠 Protected Dashboard
           │
     ┌─────┼──────────┐
     ▼     ▼          ▼
    👀    ➕         ✏️
  View   Add       Update
Students Student   Student
     │     │          │
     └─────┼──────────┘
           ▼
        🗑️ Delete
           │
           ▼
      🔗 REST API
           │
           ▼
       🟢 Node.js
           │
           ▼
       🍃 MongoDB
```

---

## 🔗 API Endpoints

### 🔐 Authentication

| Method | Endpoint          | Description    |
| ------ | ----------------- | -------------- |
| `POST` | `/api/auth/login` | 🔑 Admin login |

### 👨‍🎓 Students

| Method   | Endpoint            | Description          |
| -------- | ------------------- | -------------------- |
| `GET`    | `/api/students`     | 👀 Get all students  |
| `GET`    | `/api/students/:id` | 🔍 Get student by ID |
| `POST`   | `/api/students`     | ➕ Add a student      |
| `PUT`    | `/api/students/:id` | ✏️ Update a student  |
| `DELETE` | `/api/students/:id` | 🗑️ Delete a student |

🔒 **Student API routes require a valid JWT token.**

Example:

```text
Authorization: Bearer <JWT_TOKEN>
```

---

## 🔐 Authentication Flow

1. 👤 Admin enters email and password.
2. 📤 Frontend sends the login request.
3. 🔎 Backend verifies the credentials.
4. 🔑 Backend generates a JWT token.
5. 💾 Frontend stores the authentication token.
6. 📤 Protected API requests send the JWT token.
7. 🛡️ Backend verifies the token.
8. ✅ Authorized admin can access student records.

---

## 📝 Student Form

The Add Student form contains:

```text
🆔 Student ID
👤 Full Name
📧 Email
📱 Mobile Number
🎂 Date of Birth
⚧️ Gender
🎓 Course
🏢 Department
📚 Year
📅 Enrollment Date
🏠 Address
🌆 City
🗺️ State
```

---

## 🖥️ Application Pages

### 🔐 Login

Secure administrator login using JWT authentication.

### 📊 Dashboard

Provides access to the main student management features.

### 👨‍🎓 Students

Displays student records with pagination and management options.

### ➕ Add Student

Provides a form for adding new student information.

---

## ⚠️ Error Handling

The application handles:

* ❌ Invalid login credentials
* 🔒 Missing authentication token
* ⏰ Invalid or expired JWT token
* 🔍 Student not found
* 🆔 Duplicate student ID
* ⚠️ Invalid form data
* 🗄️ Database errors

---

## 🛡️ Security

The project uses:

* 🔑 JWT authentication
* 🔐 Password hashing with bcrypt
* 🛡️ Protected API routes
* 🔒 Authentication middleware
* 🔑 Environment variables for sensitive configuration
* 🚫 `.env` excluded from version control

---

## 🔮 Future Enhancements

* 👤 Student profile page
* 🔍 Advanced student search
* 🎯 Filter students by department and year
* 📊 Dashboard statistics and charts
* 📥 Export student records to Excel/PDF
* 👨‍💼 Admin profile management
* 👥 Multiple administrator roles
* 📱 Improved mobile responsiveness

---

## 👩‍💻 Author

**Sanika Shinde**

🎓 B.Tech Computer Science and Engineering

🐙 GitHub: [sanikadeepakshinde](https://github.com/sanikadeepakshinde)

---

## 📄 License

This project is developed for **educational and project purposes**.

---

⭐ **If you find this project useful, consider giving the repository a star!**
