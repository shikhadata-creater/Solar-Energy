import app from "./app.js";
import env from "./config/env.js";
import pool from "./db/pool.js";
import process from "node:process";

const server = app.listen(env.port, () => {
  console.log(`Solar API listening on port ${env.port}`);
});

let isShuttingDown = false;

const shutdown = (signal) => {
  if (isShuttingDown) return;
  isShuttingDown = true;
  console.log(`Received ${signal}; closing Solar API`);

  server.close(async (error) => {
    if (error) {
      console.error("Failed to close HTTP server:", error.message);
      process.exitCode = 1;
    }

    try {
      if (pool) await pool.end();
    } catch (poolError) {
      console.error("Failed to close PostgreSQL pool:", poolError.message);
      process.exitCode = 1;
    }
  });
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
