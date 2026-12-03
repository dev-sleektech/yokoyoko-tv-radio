import { cache } from "react";
import { PrismaClient } from "./generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

// App runtime traffic uses the pooled connection (DATABASE_URL). Migrations use
// the direct connection instead, see prisma.config.ts.
//
// On Cloudflare Workers a database socket opened during one request cannot be
// reused by another request ("Cannot perform I/O on behalf of a different
// request"), so the client is created once per request via React's cache()
// rather than held in a module-level singleton. Neon's pooled endpoint absorbs
// the extra connects.
const getClient = cache(() => {
  const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
  return new PrismaClient({ adapter });
});

// Same `prisma.model.method()` call sites as before; each property access is
// resolved against the current request's client.
export const prisma = new Proxy({} as PrismaClient, {
  get(_target, prop) {
    const client = getClient();
    const value = Reflect.get(client, prop, client);
    return typeof value === "function" ? value.bind(client) : value;
  },
});
