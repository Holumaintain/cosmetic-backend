import express from "express";
const router = express.Router();

router.post("/login", (req, res) => {
  res.json({ message: "Login endpoint (JWT-ready)" });
});

router.post("/register", (req, res) => {
  res.json({ message: "Register endpoint" });
});

export default router;
