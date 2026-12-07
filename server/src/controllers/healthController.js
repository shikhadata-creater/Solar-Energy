import {
  checkDatabaseConnection,
} from "../repositories/healthRepository.js";
import {
  checkGeoServerConnection,
} from "../repositories/geoserverRepository.js";

const checkService = async (name, check) => {
  try {
    await check();
    return { status: "ok" };
  } catch (error) {
    console.error(`${name} health check failed:`, error.message);
    return { status: "error" };
  }
};

export const getHealth = async (_req, res) => {
  const [database, geoserver] = await Promise.all([
    checkService("PostgreSQL", checkDatabaseConnection),
    checkService("GeoServer", checkGeoServerConnection),
  ]);
  const ready = database.status === "ok" && geoserver.status === "ok";

  res.status(ready ? 200 : 503).json({
    status: ready ? "ok" : "degraded",
    services: { database, geoserver },
  });
};
