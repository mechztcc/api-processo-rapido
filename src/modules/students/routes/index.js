const { Router } = require("express");

const studentsRouter = Router();
const listStudents = require("../controllers/students.controller");

studentsRouter.get("/list", (req, res) => {
  const students = listStudents();
  res.json(students);
});


module.exports = studentsRouter;