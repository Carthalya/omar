import { config } from "dotenv";
import { defineConfig } from "drizzle-kit";

config({ path: ".env.local" });

const databaseUrl = process.env.DATABASE_URL?.trim();

if (!databaseUrl) {
  throw new Error("DATABASE_URL is missing. Check .env.local.");
}

export default defineConfig({
  schema: [
    "./skin-intelligence/databases/**/*.schema.ts",
    "./product-intelligence/databases/**/*.schema.ts",
  ],

  out: "./drizzle",

  dialect: "postgresql",

  dbCredentials: {
    url: databaseUrl,
  },
});