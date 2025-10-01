const express = require("express");

const cors = require("cors");
const studentsRouter = require("./modules/students/routes");

const app = express();
app.use(cors());

app.use('/students', studentsRouter);

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});
