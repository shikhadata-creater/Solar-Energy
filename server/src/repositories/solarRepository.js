import solarLayers from "../config/solarLayers.js";
import { getNumericProperty } from "../utils/numericProperty.js";
import { getGeoServerFeatures } from "./geoserverRepository.js";

export const getSolarSummary = async () => {
  return Promise.all(
    solarLayers.map(async ({ name, metric, fields }) => {
      const features = await getGeoServerFeatures(name);
      let total = 0;
      let valueCount = 0;

      for (const feature of features) {
        const value = getNumericProperty(feature.properties, fields);
        if (value === null) continue;
        total += value;
        valueCount += 1;
      }

      return {
        layer: name,
        metric,
        count: features.length,
        valueCount,
        total: valueCount === 0 ? null : total,
      };
    }),
  );
};
