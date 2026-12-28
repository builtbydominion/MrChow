const express = require("express");
const connectDB = require("./config/database");
const usersRoutes = require("./routes/usersroutes");

const app = express();

app.use(express.json());app.use(express.urlencoded({ extended: true }));

app.use(express.static("public"));

app.use("/users", usersRoutes);

app.get("/", (req, res) => {
  res.send("Welcome to MrChow");
});

connectDB().then(() => {
  app.listen(3000, () => {
    console.log("Server running on port 3000");
  });
});