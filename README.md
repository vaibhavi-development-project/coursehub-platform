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
