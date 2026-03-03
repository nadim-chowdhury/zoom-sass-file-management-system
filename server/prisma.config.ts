import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    // URL for Prisma CLI commands (migrates, generate)
    url: env("DATABASE_URL"),
  },
});
