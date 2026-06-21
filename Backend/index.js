import express from "express";
import cors from "cors";

const app = express();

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

  console.log(req.body);

  res.json({
    message: "Signup successful",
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
});