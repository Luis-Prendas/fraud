import dotenv from "dotenv";
dotenv.config();

export const CONFIG = {
  PORT: parseInt(process.env.PORT || "4000"),
  INTERVAL: parseInt(process.env.GENERATION_INTERVAL_MS || "10000"),
};
