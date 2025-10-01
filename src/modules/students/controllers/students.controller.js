const fs = require("fs");
const path = require("path");

function listStudents() {
  const filePath = path.join(__dirname, "../dummy/students.json");
  const fileContent = fs.readFileSync(filePath, "utf-8");
  const students = JSON.parse(fileContent);
  return students;
}

module.exports = listStudents;
