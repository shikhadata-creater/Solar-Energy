import pool from "../db/pool.js";

export const checkDatabaseConnection = async () => {
  if (!pool) {
    throw new Error(
      "Database is not configured. Set DATABASE_URL or all DB_HOST, DB_PORT, DB_NAME, DB_USER, and DB_PASSWORD values.",
    );
  }

  await pool.query("SELECT 1");
};
