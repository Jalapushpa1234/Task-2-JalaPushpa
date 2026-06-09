const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

/* ======================
   CAREERS
====================== */

const careers = [
  {
    id: 1,
    title: "Software Engineer",
    salary: "₹8L - ₹25L",
    skills: ["HTML", "CSS", "JavaScript", "React"]
  },
  {
    id: 2,
    title: "Data Scientist",
    salary: "₹10L - ₹30L",
    skills: ["Python", "SQL", "Machine Learning"]
  },
  {
    id: 3,
    title: "UI/UX Designer",
    salary: "₹6L - ₹18L",
    skills: ["Figma", "Wireframing"]
  }
];

app.get("/api/careers", (req, res) => {
  res.json(careers);
});

/* ======================
   INTERNSHIPS
====================== */

const internships = [
  {
    id: 1,
    company: "Google",
    role: "Frontend Intern",
    location: "Remote"
  },
  {
    id: 2,
    company: "Microsoft",
    role: "Data Analyst Intern",
    location: "Hyderabad"
  },
  {
    id: 3,
    company: "Adobe",
    role: "UI/UX Intern",
    location: "Bangalore"
  }
];

app.get("/api/internships", (req, res) => {
  res.json(internships);
});

/* ======================
   PROFILE
====================== */

app.get("/api/profile", (req, res) => {
  res.json({
    name: "John Doe",
    email: "john@example.com",
    skills: ["HTML", "CSS", "JavaScript", "React"]
  });
});

/* ======================
   DASHBOARD
====================== */

app.get("/api/dashboard", (req, res) => {
  res.json({
    learningProgress: "75%",
    applications: 12,
    completedSkills: 8,
    careerMatches: 24
  });
});

/* ======================
   CONTACT FORM
====================== */

app.post("/api/contact", (req, res) => {

  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: "All fields are required"
    });
  }

  res.json({
    success: true,
    message: "Message sent successfully"
  });

});

/* ======================
   APPLY INTERNSHIP
====================== */

app.post("/api/apply", (req, res) => {

  const { name, internshipId } = req.body;

  if (!name || !internshipId) {
    return res.status(400).json({
      success: false,
      message: "Missing required fields"
    });
  }

  res.json({
    success: true,
    message: "Application submitted successfully"
  });

});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`SkillForge API running on port ${PORT}`);
}); 