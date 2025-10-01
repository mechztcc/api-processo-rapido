const { Router } = require("express");

const studentsRouter = Router();
const {
  listStudents,
  onSaveStudents,
} = require("../controllers/students.controller");

studentsRouter.get("/list", (req, res) => {
  const students = listStudents();
  res.json(students);
});

studentsRouter.post("/create", (req, res) => {
  const payload = req.body;
  
  const students = onSaveStudents(payload);
  res.json(students);
});

module.exports = studentsRouter;
