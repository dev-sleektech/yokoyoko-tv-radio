// Cloudflare build without baking secrets into the Worker.
//
// @opennextjs/cloudflare copies EVERY value from .env, .env.local and
// .env.<mode>[.local] into .open-next/cloudflare/next-env.mjs, i.e. into the
// deployed Worker script, in plain text. Runtime secrets must instead come only
// from Worker secrets (`wrangler secret put`) or .dev.vars locally.
//
// So: move the .env* files aside for the build, pass the one value the build
// genuinely needs (DATABASE_URL, to pre-render pages) through the process
// environment, which OpenNext does not copy, then always put the files back.
// The build fails loudly if a secret-looking value still reaches next-env.mjs.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const SUFFIX = ".cf-build-hidden";
const envFiles = fs.readdirSync(root).filter((f) => /^\.env(\..+)?$/.test(f) && f !== ".env.example");

// Recover from an earlier run that was killed before restoring.
for (const f of fs.readdirSync(root).filter((f) => f.endsWith(SUFFIX))) {
  const original = f.slice(0, -SUFFIX.length);
  if (!fs.existsSync(path.join(root, original))) fs.renameSync(path.join(root, f), path.join(root, original));
}

function readDotenv(file) {
  const out = {};
  if (!fs.existsSync(file)) return out;
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = /^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/.exec(line);
    if (!m) continue;
    out[m[1]] = m[2].replace(/^(['"])(.*)\1$/, "$2").replace(/\\\$/g, "$");
  }
  return out;
}

const buildEnv = { ...process.env };
const local = { ...readDotenv(path.join(root, ".dev.vars")), ...readDotenv(path.join(root, ".env.local")) };
if (!buildEnv.DATABASE_URL && local.DATABASE_URL) buildEnv.DATABASE_URL = local.DATABASE_URL;

let status = 1;
try {
  for (const f of envFiles) fs.renameSync(path.join(root, f), path.join(root, f + SUFFIX));
  const result = spawnSync("npx", ["opennextjs-cloudflare", "build"], {
    cwd: root,
    env: buildEnv,
    stdio: "inherit",
    shell: true,
  });
  status = result.status ?? 1;
} finally {
  for (const f of envFiles) {
    const hidden = path.join(root, f + SUFFIX);
    if (fs.existsSync(hidden)) fs.renameSync(hidden, path.join(root, f));
  }
}

if (status === 0) {
  const baked = path.join(root, ".open-next", "cloudflare", "next-env.mjs");
  const text = fs.existsSync(baked) ? fs.readFileSync(baked, "utf8") : "";
  const leaked = /(PASSWORD|SECRET|TOKEN|_KEY|DATABASE_URL|POSTGRES|PG[A-Z])/.exec(text);
  if (leaked) {
    console.error(`\ncf-build: secret-looking value (${leaked[1]}) was baked into next-env.mjs; refusing.`);
    process.exit(1);
  }
  console.log("\ncf-build: no .env values baked into the Worker.");
}
process.exit(status);
