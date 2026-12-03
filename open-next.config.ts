import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import kvIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/kv-incremental-cache";
import d1NextTagCache from "@opennextjs/cloudflare/overrides/tag-cache/d1-next-tag-cache";

// Pre-rendered pages (/, /news, /podcasts, ...) live in KV, and revalidatePath()
// calls from the admin CMS are recorded in D1 so an edit marks the cached page
// stale immediately. Without these two, admin edits would never reach the
// public pages on Cloudflare. No time-based revalidation is used, so no queue.
export default defineCloudflareConfig({
  incrementalCache: kvIncrementalCache,
  tagCache: d1NextTagCache,
});
