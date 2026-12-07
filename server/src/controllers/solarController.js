import { getSolarSummary } from "../repositories/solarRepository.js";

export const getSummary = async (_req, res) => {
  try {
    const layers = await getSolarSummary();
    res.json({ layers });
  } catch (error) {
    console.error("Solar summary request failed:", error.message);
    res.status(502).json({
      error: "Could not retrieve solar summary from GeoServer",
    });
  }
};
