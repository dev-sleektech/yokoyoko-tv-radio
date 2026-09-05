import "dotenv/config";
import { defineConfig } from "prisma/config";

// Migrations run over Neon's direct (unpooled) connection, not the pooled one —
// the pooled PgBouncer connection doesn't support the session-level statements
// Prisma Migrate needs and can fail with errors that never mention pooling
// (e.g. `prepared statement "s0" already exists`). App runtime queries use the
// pooled DATABASE_URL instead, see lib/prisma.ts.
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  datasource: { url: process.env["DATABASE_URL_UNPOOLED"] },
});
