import assert from "node:assert/strict";
import { test } from "node:test";
import { getNumericProperty } from "../src/utils/numericProperty.js";

test("reads GeoTagged capacity using its exact field name", () => {
  assert.equal(
    getNumericProperty(
      { "Capacity (in kW)": 5, Capacity: 0.005 },
      ["Capacity (in kW)", "Capacity"],
    ),
    5,
  );
});

test("falls back to another capacity field when the preferred value is blank", () => {
  assert.equal(
    getNumericProperty(
      { "Capacity (KW)": "", Capacity: "25" },
      ["Capacity (KW)", "Capacity"],
    ),
    25,
  );
});

test("returns null when capacity is missing instead of treating it as zero", () => {
  assert.equal(getNumericProperty({ capacity: "" }, ["capacity"]), null);
});

test("accepts capacity property names without case sensitivity", () => {
  assert.equal(getNumericProperty({ CAPACITY: "5.6" }, ["Capacity"]), 5.6);
});
