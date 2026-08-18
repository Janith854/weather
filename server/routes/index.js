import { Router } from "express";
import register from "../metrics/prometheus.js";
import weatherRoutes from "./weatherRoutes.js";
import forecastRoutes from "./forecastRoutes.js";
import favoritesRoutes from "./favoritesRoutes.js";
import recentRoutes from "./recentRoutes.js";

const router = Router();

/**
 * Health Check Endpoint
 * GET /api/health
 */
router.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    status: "UP",
    service: "WeatherSphere Backend",
    version: "1.0.0",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

/**
 * Prometheus Metrics Endpoint
 * GET /api/metrics
 */
router.get("/metrics", async (req, res) => {
  res.set("Content-Type", register.contentType);
  res.end(await register.metrics());
});

/**
 * Weather API Routes
 */
router.use("/weather", weatherRoutes);
router.use("/forecast", forecastRoutes);
router.use("/favorites", favoritesRoutes);
router.use("/recent", recentRoutes);

export default router;