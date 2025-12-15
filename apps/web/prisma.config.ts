import { defineConfig } from "prisma/config";
import path from "node:path";

// Učitaj .env.local za lokalni development
import { config } from "dotenv";
config({ path: path.resolve(__dirname, ".env.local") });

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  engine: "classic",
  datasource: {
    url: process.env.DATABASE_URL!,
  },
});
