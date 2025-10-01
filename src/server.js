const express = require("express");
const mongoose = require("mongoose");

const cors = require("cors");
const studentsRouter = require("./modules/students/routes");

const app = express();
app.use(cors());
app.use(express.json());

const mongoURI =
  "mongodb+srv://albertopaiva2812_db_user:Banj9Ji4TMG2m4yA@cluster0.e1uppfr.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";


app.use("/students", studentsRouter);

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");

  mongoose
    .connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    .then(() => console.log("Connected to MongoDB Atlas"))
    .catch((err) => console.error("MongoDB Atlas connection error:", err));
});
