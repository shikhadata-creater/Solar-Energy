import dotenv from "dotenv";
import process from "node:process";

dotenv.config();

const parsePort = (value) => {
  const port = Number(value || 8060);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT must be an integer between 1 and 65535");
  }
  return port;
};

const parseBoolean = (name, value) => {
  if (value === undefined || value === "") return false;
  if (value === "true") return true;
  if (value === "false") return false;
  throw new Error(`${name} must be "true" or "false"`);
};

const normalizeGeoServerUrl = (value) => {
  if (!value) return null;

  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error("GEOSERVER_URL must be an absolute HTTP or HTTPS URL");
  }

  if (!["http:", "https:"].includes(url.protocol)) {
    throw new Error("GEOSERVER_URL must use HTTP or HTTPS");
  }
  if (url.username || url.password || url.search || url.hash) {
    throw new Error("GEOSERVER_URL must not contain credentials, query, or hash");
  }

  return url.toString().replace(/\/+$/, "");
};

const databaseUrl = process.env.DATABASE_URL?.trim();
const databaseHost = process.env.DB_HOST?.trim();
const databasePort = process.env.DB_PORT?.trim();
const databaseName = process.env.DB_NAME?.trim();
const databaseUser = process.env.DB_USER?.trim();
const databasePassword = process.env.DB_PASSWORD;

let database = null;
if (databaseUrl) {
  let url;
  try {
    url = new URL(databaseUrl);
  } catch {
    throw new Error("DATABASE_URL must be a valid PostgreSQL URL");
  }
  if (!["postgres:", "postgresql:"].includes(url.protocol)) {
    throw new Error("DATABASE_URL must use the postgres or postgresql protocol");
  }
  database = { connectionString: databaseUrl };
} else if (
  databaseHost &&
  databasePort &&
  databaseName &&
  databaseUser &&
  databasePassword
) {
  const parsedPort = Number(databasePort);
  if (!Number.isInteger(parsedPort) || parsedPort < 1 || parsedPort > 65535) {
    throw new Error("DB_PORT must be an integer between 1 and 65535");
  }
  database = {
    host: databaseHost,
    port: parsedPort,
    database: databaseName,
    user: databaseUser,
    password: databasePassword,
  };
}

const env = Object.freeze({
  port: parsePort(process.env.PORT),
  corsOrigins: (process.env.CORS_ORIGIN || "http://localhost:8070")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
  database,
  databaseSsl: parseBoolean("DB_SSL", process.env.DB_SSL),
  geoserverUrl: normalizeGeoServerUrl(process.env.GEOSERVER_URL?.trim()),
  dependencyTimeoutMs: 5000,
});

export default env;
