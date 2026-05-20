<<<<<<< HEAD
# 📚CourseHub – Enroll. Learn. Grow.

A complete MERN stack web application for managing student registrations and course enrollments. This project demonstrates full-stack development with user authentication, role-based access, and database management.

---

## 📖 Table of Contents

1. [Project Overview](#project-overview)
2. [Features](#features)
3. [Technology Stack](#technology-stack)
4. [Quick Start](#quick-start)
5. [How to Login](#how-to-login)
6. [Project Structure](#project-structure)
7. [API Endpoints](#api-endpoints)
8. [Database Models](#database-models)
9. [Troubleshooting](#troubleshooting)
10. [Screenshots](#screenshots)

---

## 🎯 Project Overview

The **CourseHub – Enroll. Learn. Grow.** is a web-based platform designed to simplify student registration and course enrollment. It features:

- **For Students**: Register, login, browse courses, and enroll in classes
- **For Admins**: Manage courses, view student data, and access system analytics
- **Authentication**: Secure JWT-based login with separate student and admin accounts
- **Database**: MongoDB for persistent data storage
- **Responsive Design**: Works on desktop, tablet, and mobile devices

**Use Case**: Educational institutions can use this system to automate student registration and course management processes.

---

## ✨ Features

### 👤 Student Features
- ✅ **User Registration** - Create account with email and password
- ✅ **Secure Login** - JWT-based authentication
- ✅ **Browse Courses** - View all available courses with details
- ✅ **Enroll in Courses** - Register for multiple courses at once
- ✅ **View Dashboard** - See enrolled courses and schedule
- ✅ **Edit Profile** - Update personal information (name, phone)
- ✅ **View Grades** - Check GPA and academic status

### 🔐 Admin Features
- ✅ **Admin Dashboard** - View system statistics and analytics
- ✅ **Create Courses** - Add new courses with full details
- ✅ **Manage Courses** - Edit and delete courses
- ✅ **Manage Students** - View all students and delete accounts
- ✅ **View Statistics** - See enrollments and course popularity
- ✅ **Top Courses** - Monitor most popular courses
- ✅ **Recent Registrations** - View new student signups

### 🔧 Technical Features
- ✅ **JWT Authentication** - Secure token-based login
- ✅ **Password Hashing** - bcryptjs encryption
- ✅ **MongoDB** - Non-relational database
- ✅ **CORS Enabled** - Cross-origin requests allowed
- ✅ **Error Handling** - Comprehensive error messages
- ✅ **Responsive Design** - Mobile, tablet, and desktop
- ✅ **Protected Routes** - Admin and student route protection

---

## 🛠️ Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - Token-based authentication
- **bcryptjs** - Password hashing

### Frontend
- **React** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **CSS3** - Styling
- **JavaScript ES6+** - Programming language

### Tools
- **npm** - Package manager
- **Postman** - API testing (optional)
- **Git** - Version control

---

## 🚀 Quick Start

### Prerequisites
Before you begin, make sure you have:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **MongoDB Atlas Account** - [Sign up free](https://www.mongodb.com/cloud/atlas)
- **Code Editor** - VS Code recommended
- **Git** - [Download](https://git-scm.com/)

### Step 1: Clone the Repository

```bash
git clone https://github.com/yourusername/student-register-system.git
cd student-register-system
```

### Step 2: Backend Setup

```bash
# Navigate to server folder
cd server

# Install dependencies
npm install express mongoose dotenv cors bcryptjs jsonwebtoken

# Create .env file
touch .env
```

**Add to `.env`:**
```
MONGODB_URI=your_mongodb_connection_string
PORT=5000
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

**Get MongoDB URI:**
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free account
3. Create cluster
4. Get connection string
5. Copy to .env file

**Start Backend:**
```bash
npm run dev
```

Expected output:
```
✓ MongoDB connected
✓ Server running on port 5000
```

### Step 3: Frontend Setup

Open a **NEW terminal** (keep backend running):

```bash
# Navigate to client folder
cd client

# Create React app (if not done)
npx create-react-app .

# Install dependencies
npm install react-router-dom axios

# Create .env file
touch .env
```

**Add to `.env`:**
```
REACT_APP_API_URL=http://localhost:5000/api
```

**Start Frontend:**
```bash
npm start
```

App opens automatically at `http://localhost:3000`

---

## 🔐 How to Login

### Login as Admin

#### Method 1: Web Interface (Easiest)

1. Go to `http://localhost:3000`
2. Click **"Admin Login"** button (orange)
3. Enter credentials:
   - **Username**: `admin`
   - **Password**: `admin123`
4. Click **"Admin Login"**
5. ✅ Redirected to Admin Dashboard

#### Method 2: Create Your Own Admin (Postman)

**Step 1:** Open Postman

**Step 2:** Create new POST request
```
URL: http://localhost:5000/api/admin/register
```

**Step 3:** Add Headers
```
Content-Type: application/json
```

**Step 4:** Add Body (raw JSON)
```json
{
  "username": "admin",
  "password": "admin123",
  "email": "admin@example.com"
}
```

**Step 5:** Click Send
- ✅ Admin account created!

---

### Login as Student

1. Go to `http://localhost:3000`
2. Click **"Create Account"** (Register)
3. Fill in details:
   - First Name: John
   - Last Name: Doe
   - Email: john@example.com
   - Password: password123
   - Phone: 1234567890
   - Date of Birth: Select date
   - Gender: Select gender
4. Click **"Register"**
5. ✅ Automatically logged in
6. Redirected to Student Dashboard

---

## 📊 Admin Dashboard Overview

After logging in as admin, you'll see:

### Dashboard Statistics
- **Total Students** - Count of all registered students
- **Total Courses** - Count of all available courses
- **Enrollments** - Total number of student enrollments
- **Active Students** - Students currently enrolled

### Quick Actions
- **Add Course** - Create new course
- **Manage Courses** - Edit/delete courses
- **Manage Students** - View/delete students
- **View Analytics** - See detailed statistics

### Available Operations

1. **Add Course**
   - Click "Add Course" button
   - Fill: Course Code, Name, Credits, Instructor, Capacity
   - Set: Schedule (days, time, room)
   - Click "Create Course"

2. **Manage Courses**
   - View all courses in table
   - See enrolled students and capacity
   - Delete courses if needed

3. **Manage Students**
   - View all registered students
   - See registration number and status
   - Delete student accounts if needed

4. **View Dashboard**
   - See statistics
   - View top courses by enrollment
   - See recent student registrations

---

## 📊 Student Dashboard Overview

After logging in as student, you'll see:

### Dashboard Features
- **Your Information** - Name, email, registration number
- **Enrolled Courses** - List of courses you're taking
- **Quick Actions** - Links to courses and profile

### Available Operations

1. **Browse Courses**
   - Click "Courses" in navbar
   - View all available courses
   - Click "Enroll" to register for course

2. **View Profile**
   - Click "Profile" in navbar
   - See personal information
   - Click "Edit Profile" to update name/phone

3. **Check Dashboard**
   - Click "Dashboard" in navbar
   - See all enrolled courses
   - View course schedule

---

## 📁 Project Structure

```
student-register-system/
│
├── server/
│   ├── models/
│   │   ├── Student.js          (Student schema)
│   │   ├── Course.js           (Course schema)
│   │   └── Admin.js            (Admin schema)
│   │
│   ├── controllers/
│   │   └── authController.js   (Login/Register logic)
│   │
│   ├── routes/
│   │   ├── auth.js             (Student auth routes)
│   │   ├── admin.js            (Admin auth routes)
│   │   ├── courses.js          (Course routes)
│   │   └── students.js         (Student routes)
│   │
│   ├── middleware/
│   │   ├── auth.js             (Student authentication)
│   │   └── adminAuth.js        (Admin authentication)
│   │
│   ├── server.js               (Main server file)
│   ├── .env                    (Environment variables)
│   └── package.json
│
└── client/
    ├── public/
    │   └── index.html          (Main HTML file)
    │
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx      (Navigation bar)
    │   │   ├── Navbar.css
    │   │   └── Footer.jsx      (Footer)
    │   │
    │   ├── pages/
    │   │   ├── Home.jsx                (Home page)
    │   │   ├── Register.jsx            (Student signup)
    │   │   ├── Login.jsx               (Student login)
    │   │   ├── AdminLogin.jsx          (Admin login)
    │   │   ├── AdminHome.jsx           (Admin home)
    │   │   ├── AdminDashboard.jsx      (Admin dashboard)
    │   │   ├── Dashboard.jsx           (Student dashboard)
    │   │   ├── CourseList.jsx          (All courses)
    │   │   ├── AddCourse.jsx           (Add course)
    │   │   ├── ManageCourses.jsx       (Course management)
    │   │   ├── ManageStudents.jsx      (Student management)
    │   │   └── StudentProfile.jsx      (Student profile)
    │   │
    │   ├── App.jsx              (Main app component)
    │   ├── App.css              (App styling)
    │   ├── index.js             (Entry point)
    │   └── index.css            (Global styles)
    │
    ├── .env                     (Environment variables)
    └── package.json
```

---

## 📡 API Endpoints

### Authentication Endpoints

| Method | Endpoint | Purpose | Auth |
|--------|----------|---------|------|
| POST | `/api/auth/register` | Register student | ❌ |
| POST | `/api/auth/login` | Login student | ❌ |
| GET | `/api/auth/me` | Get current student | ✅ |
| POST | `/api/admin/register` | Register admin | ❌ |
| POST | `/api/admin/login` | Login admin | ❌ |
| GET | `/api/admin/dashboard` | Admin stats | ✅ |

### Course Endpoints

| Method | Endpoint | Purpose | Auth |
|--------|----------|---------|------|
| GET | `/api/courses` | Get all courses | ❌ |
| POST | `/api/courses` | Create course | ✅ Admin |
| POST | `/api/courses/:id/enroll` | Enroll in course | ✅ Student |
| DELETE | `/api/courses/:id` | Delete course | ✅ Admin |

### Student Management

| Method | Endpoint | Purpose | Auth |
|--------|----------|---------|------|
| GET | `/api/students` | Get all students | ✅ Admin |
| DELETE | `/api/students/:id` | Delete student | ✅ Admin |

---

## 💾 Database Models

### Student Collection
```
{
  firstName: String,
  lastName: String,
  email: String (unique),
  password: String (hashed),
  phone: String,
  dateOfBirth: Date,
  gender: String,
  registrationNumber: String (auto-generated),
  enrolledCourses: [ObjectId],
  status: String,
  gpa: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Course Collection
```
{
  courseCode: String (unique),
  courseName: String,
  description: String,
  credits: Number,
  instructor: String,
  semester: String,
  capacity: Number,
  enrolledStudents: [ObjectId],
  schedule: {
    days: [String],
    startTime: String,
    endTime: String,
    room: String
  },
  createdAt: Date,
  updatedAt: Date
}
```

### Admin Collection
```
{
  username: String (unique),
  password: String (hashed),
  email: String,
  permissions: {
    canCreateCourses: Boolean,
    canDeleteCourses: Boolean,
    canManageStudents: Boolean,
    canViewReports: Boolean
  },
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🐛 Troubleshooting

### Problem: "Cannot connect to MongoDB"
**Solution:**
1. Check internet connection
2. Verify MongoDB URI in .env
3. Whitelist your IP in MongoDB Atlas
4. Restart backend server

### Problem: "Port 5000 already in use"
**Solution:**
```bash
# Windows
npx kill-port 5000

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

### Problem: "Cannot find module" error
**Solution:**
```bash
cd client
npm install
# or
cd server
npm install
```

### Problem: "Login page not working"
**Solution:**
1. Make sure backend is running (npm run dev)
2. Check REACT_APP_API_URL in client/.env
3. Clear browser cache (Ctrl+Shift+Delete)
4. Check console (F12) for errors

### Problem: "CORS error" when logging in
**Solution:**
1. Ensure backend has CORS enabled
2. Check API_URL in frontend .env
3. Restart both servers

---

## 📸 Screenshots

### Home Page
- Welcome message
- Feature highlights
- Quick action buttons
- Beautiful gradient design

### Admin Login
- Clean login form
- Username and password fields
- Error message display
- Redirect to admin dashboard

### Admin Dashboard
- System statistics (Students, Courses, Enrollments)
- Top courses by enrollment
- Recent student registrations
- Quick action buttons

### Student Registration
- Personal information form
- Email and password fields
- Phone and date of birth
- Gender selection
- Form validation

### Student Dashboard
- Enrolled courses list
- Course schedule
- Student profile information
- Quick links to courses

### Course Management
- Add course form
- Manage courses page
- Course list with details
- Delete functionality

---

## 🎓 Learning Outcomes

By completing this project, you've learned:

✅ **Frontend**: React, React Router, Axios, CSS
✅ **Backend**: Node.js, Express, MongoDB
✅ **Database**: Schema design, relationships
✅ **Authentication**: JWT, password hashing
✅ **Full-Stack**: Connecting frontend to backend
✅ **API Design**: RESTful endpoints
✅ **Error Handling**: Try-catch, validation
✅ **Responsive Design**: Mobile-friendly UI

---

## 📚 Additional Resources

- [React Documentation](https://react.dev/)
- [Express.js Guide](https://expressjs.com/)
- [MongoDB Tutorial](https://docs.mongodb.com/)
- [JWT Explanation](https://jwt.io/)
- [REST API Best Practices](https://restfulapi.net/)

---



## ✅ Checklist for Running the Project

- [ ] Node.js and npm installed
- [ ] MongoDB Atlas account created
- [ ] Repository cloned
- [ ] Backend .env configured with MongoDB URI
- [ ] Backend dependencies installed (npm install)
- [ ] Backend running (npm run dev)
- [ ] Frontend .env configured with API URL
- [ ] Frontend dependencies installed (npm install)
- [ ] Frontend running (npm start)
- [ ] Browser opened to localhost:3000
- [ ] Can login as admin (username: admin, password: admin123)
- [ ] Can register and login as student

---

]
=======
 # 🚀 CourseHub – Enroll. Learn. Grow.

A full-stack **Learning Management System (LMS)** built using the MERN stack. CourseHub allows admins to manage courses and students to explore and enroll in various technical courses like Programming, DSA, Python, and Web Development.

---

## 📌 Features

### 👨‍💼 Admin

* Add new courses
* Update existing courses
* Delete courses
* Manage student enrollments

### 🎓 Student

* Browse available courses
* Enroll in courses
* View enrolled courses

### 🔐 Authentication

* Secure login & registration
* Password hashing using bcrypt
* JWT-based authentication

---

## 🛠 Tech Stack

### Frontend

* React.js
* React Router DOM
* Axios
* HTML5, CSS3, JavaScript

### Backend

* Node.js
* Express.js

### Database

* MongoDB
* Mongoose

### Other Tools & Libraries

* bcryptjs (password hashing)
* jsonwebtoken (authentication)
* dotenv (environment variables)
* cors (cross-origin requests)
* validator (input validation)
* nodemon (development server)

---

## 📂 Project Structure

```
CourseHub/
│
├── client/        # React Frontend
├── server/        # Node.js Backend
├── models/        # Mongoose Models
├── routes/        # API Routes
├── controllers/   # Business Logic
└── config/        # DB Configuration
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```
git clone https://github.com/vaibhavi-development-project/coursehub-platform.git
cd coursehub
```

### 2️⃣ Setup Backend

```
cd server
npm install
```

Create a `.env` file and add:

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

Run backend:

```
npm run dev
```

### 3️⃣ Setup Frontend

```
cd client
npm install
npm start
```

---

## 🔗 API Endpoints (Sample)

### Auth

* POST /api/register
* POST /api/login

### Courses

* GET /api/courses
* POST /api/courses
* PUT /api/courses/:id
* DELETE /api/courses/:id

### Enrollment

* POST /api/enroll
* GET /api/enrollments

---

## 🎯 Use Case

This project is designed for:

* Coaching institutes
* Training centers
* Online learning platforms

It helps manage courses and student enrollments efficiently.

---

## 🚀 Future Enhancements

* Payment integration
* Course progress tracking
* Certificates generation
* Admin analytics dashboard


---

## 🤝 Contributing

Contributions are welcome! Feel free to fork this repo and submit a pull request.

---

## 📄 License

This project is licensed under the ISC License.

---

## 💡 Author

Developed by Vaibhavi Dave

---

⭐ If you like this project, don’t forget to give it a star!
>>>>>>> f436e2150975de37f6c727abcbccff74163dbab8
