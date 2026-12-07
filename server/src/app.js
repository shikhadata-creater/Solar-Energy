import cors from "cors";
import express from "express";
import env from "./config/env.js";
import healthRoutes from "./routes/healthRoutes.js";
import solarRoutes from "./routes/solarRoutes.js";

const app = express();

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || env.corsOrigins.includes(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error("Origin is not allowed by CORS"));
    },
  }),
);
app.use(express.json({ limit: "1mb" }));

app.get("/api", (_req, res) => {
  res.json({ name: "Solar API", status: "ok" });
});
app.use("/api/health", healthRoutes);
app.use("/api/solar", solarRoutes);

app.use((_req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use((error, _req, res, next) => {
  console.error("Unhandled API error:", error.message);
  if (res.headersSent) {
    next(error);
    return;
  }
  res.status(500).json({ error: "Internal server error" });
});

export default app;
