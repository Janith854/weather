import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    status: "UP",
    service: "WeatherSphere Backend",
    timestamp: new Date().toISOString(),
  });
});

export default router;