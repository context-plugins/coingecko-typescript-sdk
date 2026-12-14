import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type ExchangeVolumeChart = string | number;

export const exchangeVolumeChartSchema: Schema<ExchangeVolumeChart> = s.of<ExchangeVolumeChart>(
  s.union([s.string(), s.float64()]),
);
