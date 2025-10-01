const { log } = require("console");
const fs = require("fs");
const path = require("path");

function listStudents() {
  const filePath = path.join(__dirname, "../dummy/students.json");
  const fileContent = fs.readFileSync(filePath, "utf-8");
  const students = JSON.parse(fileContent);
  return students;
}

function onSaveStudents(payload) {
  const filePath = path.join(__dirname, "../dummy/students.json");
  const fileContent = fs.readFileSync(filePath, "utf-8");

  const students = JSON.parse(fileContent);
  students.push(payload);

  fs.writeFileSync(filePath, JSON.stringify(students, null, 2));
  return payload;
}

module.exports = { listStudents, onSaveStudents };
