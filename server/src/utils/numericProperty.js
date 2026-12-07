export const getNumericProperty = (properties, fieldNames) => {
  if (!properties || typeof properties !== "object") return null;

  const values = new Map(
    Object.entries(properties).map(([name, value]) => [
      name.trim().toLowerCase(),
      value,
    ]),
  );

  for (const fieldName of fieldNames) {
    const value = values.get(fieldName.trim().toLowerCase());
    if (value === undefined || value === null || String(value).trim() === "") {
      continue;
    }

    const numericValue = Number(String(value).replace(/,/g, "").trim());
    if (Number.isFinite(numericValue)) return numericValue;
  }

  return null;
};
