/*import express from "express";
import cors from "cors";

const app = express();
const users = [];

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend working");
});

app.post("/signup", (req, res) => {

  console.log("===== SIGNUP ROUTE HIT =====");

  const { username, email, password } = req.body;

  const newUser = {
    username,
    email,
    password,
  };

  users.push(newUser);

  console.log(users);

  res.json({
    message: "Signup successful",
    users,
  });

});

app.post("/login", (req, res) => {

  console.log(req.body);

  res.json({
    message: "Login successful",
  });

});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});*/