# Task-2-JalaPushpa
# 🚀 SkillForge Backend API

## 📌 Project Overview

SkillForge Backend API is a RESTful backend application developed using Node.js and Express.js. It provides APIs for managing career information, internship opportunities, user profiles, dashboard statistics, contact messages, and internship applications.

This project was developed as part of my Backend Development Internship Project at DecodeLabs.

---

## 🛠️ Technologies Used

- Node.js
- Express.js
- CORS
- REST API
- JSON

---

## ✨ Features

### Career Explorer API
- Retrieve career information
- Salary details
- Required skills

### Internship Hub API
- Retrieve internship listings
- Company details
- Internship roles
- Location information

### User Profile API
- User details
- Skills information

### Dashboard API
- Learning progress
- Completed skills
- Internship applications
- Career match statistics

### Contact API
- Submit contact form data
- Basic input validation

### Internship Application API
- Submit internship applications
- Validate user input

---

## 📂 API Endpoints

### Careers

```http
GET /api/careers
```

Returns all available career paths.

### Internships

```http
GET /api/internships
```

Returns internship opportunities.

### Profile

```http
GET /api/profile
```

Returns user profile information.

### Dashboard

```http
GET /api/dashboard
```

Returns dashboard statistics.

### Contact Form

```http
POST /api/contact
```

Submit contact requests.

Example Request:

```json
{
  "name": "Jala",
  "email": "jala@example.com",
  "message": "Need support"
}
```

### Internship Application

```http
POST /api/apply
```

Submit internship applications.

Example Request:

```json
{
  "name": "Jala",
  "internshipId": 1
}
```

---

## ⚙️ Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to project folder:

```bash
cd SkillForge-Backend
```

Install dependencies:

```bash
npm install
```

Start the server:

```bash
node server.js
```

---

## 🚀 Server

http://localhost:5000
```

---

## 🧪 Testing

APIs were tested using:

- Postman
- Browser (GET Endpoints)

---

## 📚 Learning Outcomes

Through this project, I gained hands-on experience in:

- Backend Development
- REST API Design
- Request Handling
- Response Management
- Data Validation
- Express.js Fundamentals
- API Testing with Postman

---

## 👨‍💻 Developed During

Backend Development  at **DecodeLabs**

---

## 👤 Author

**Jala**
