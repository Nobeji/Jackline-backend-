const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    name: "Your Name",
    bio: "Full-stack developer passionate about building scalable web applications and delightful user experiences.",
    skills: [
      "JavaScript",
      "TypeScript",
      "React",
      "Node.js",
      "Express",
      "Python",
      "PostgreSQL",
      "MongoDB",
      "Docker",
      "AWS",
    ],
    education: [
      {
        degree: "B.S. in Computer Science",
        school: "University Name",
        year: "2020",
      },
    ],
  });
});

module.exports = router;
