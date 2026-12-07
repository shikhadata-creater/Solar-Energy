import pg from "pg";
import env from "../config/env.js";

const { Pool } = pg;

const pool = env.database
  ? new Pool({
      ...env.database,
      ssl: env.databaseSsl ? { rejectUnauthorized: true } : undefined,
      max: 10,
      connectionTimeoutMillis: env.dependencyTimeoutMs,
      idleTimeoutMillis: 30000,
    })
  : null;

if (pool) {
  pool.on("error", (error) => {
    console.error("Unexpected PostgreSQL pool error:", error.message);
  });
}

export default pool;
