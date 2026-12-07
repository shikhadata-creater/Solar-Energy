import env from "../config/env.js";

const createWfsUrl = (parameters) => {
  if (!env.geoserverUrl) {
    throw new Error("GeoServer is not configured. Set GEOSERVER_URL.");
  }

  const url = new URL("ows", `${env.geoserverUrl}/`);
  for (const [name, value] of Object.entries(parameters)) {
    url.searchParams.set(name, value);
  }
  return url;
};

const getResponseText = async (url, accept) => {
  const controller = new AbortController();
  const timeout = setTimeout(
    () => controller.abort(),
    env.dependencyTimeoutMs,
  );

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: accept },
    });
    return { response, body: await response.text() };
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("GeoServer request timed out");
    }
    throw error;
  } finally {
    clearTimeout(timeout);
  }
};

export const checkGeoServerConnection = async () => {
  const url = createWfsUrl({
    service: "WFS",
    request: "GetCapabilities",
  });
  const { response, body } = await getResponseText(
    url,
    "application/xml, text/xml",
  );

  if (!response.ok) {
    throw new Error(`GeoServer responded with HTTP ${response.status}`);
  }
  if (!body.includes("WFS_Capabilities")) {
    throw new Error("GeoServer returned an invalid WFS capabilities response");
  }
};

export const getGeoServerFeatures = async (layerName) => {
  const url = createWfsUrl({
    service: "WFS",
    version: "1.0.0",
    request: "GetFeature",
    typeName: layerName,
    outputFormat: "application/json",
    srsName: "EPSG:4326",
  });
  const { response, body } = await getResponseText(
    url,
    "application/json",
  );

  if (!response.ok) {
    throw new Error(
      `GeoServer returned HTTP ${response.status} for ${layerName}`,
    );
  }

  let data;
  try {
    data = JSON.parse(body);
  } catch {
    throw new Error(`GeoServer returned non-JSON data for ${layerName}`);
  }

  if (!Array.isArray(data.features)) {
    throw new Error(`GeoServer response has no feature list for ${layerName}`);
  }

  return data.features;
};
