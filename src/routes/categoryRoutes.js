import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
  res.json([
    { name: "Skincare" },
    { name: "Hair Care" },
    { name: "Bath & Body" },
    { name: "Supplements" },
  ]);
});

export default router;
