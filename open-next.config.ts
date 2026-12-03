import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import kvIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/kv-incremental-cache";
import d1NextTagCache from "@opennextjs/cloudflare/overrides/tag-cache/d1-next-tag-cache";
import memoryQueue from "@opennextjs/cloudflare/overrides/queue/memory-queue";

// Pre-rendered pages (/, /news, /podcasts, ...) live in KV, and revalidatePath()
// calls from the admin CMS are recorded in D1 so an edit marks the cached page
// stale immediately. Without these two, admin edits would never reach the
// public pages on Cloudflare. The in-worker queue runs the background rebuilds
// for the pages that also refresh on a timer (export const revalidate = 600).
export default defineCloudflareConfig({
  incrementalCache: kvIncrementalCache,
  tagCache: d1NextTagCache,
  queue: memoryQueue,
});
