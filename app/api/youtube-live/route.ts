import { clientIp, rateLimit } from "@/lib/security";

export const dynamic = "force-dynamic";

// YouTube channel ids are "UC" + 22 url-safe characters. Anything else would
// let callers point the server-side fetch at arbitrary youtube.com paths.
const CHANNEL_ID_RE = /^UC[A-Za-z0-9_-]{22}$/;
// Browsers and Cloudflare may reuse an answer for a minute.
const CACHE = { "Cache-Control": "public, max-age=60, s-maxage=60" };

export async function GET(request: Request) {
  const channelId = new URL(request.url).searchParams.get("channelId");

  if (!channelId || !CHANNEL_ID_RE.test(channelId)) {
    return Response.json({ live: false, error: "invalid channelId" }, { status: 400 });
  }
  if (!(await rateLimit("PUBLIC_API_LIMITER", `yt:${clientIp(request.headers)}`))) {
    return Response.json({ live: false, error: "rate limited" }, { status: 429, headers: { "Retry-After": "60" } });
  }

  try {
    const res = await fetch(`https://www.youtube.com/channel/${channelId}/live`, {
      redirect: "manual",
      headers: { "User-Agent": "Mozilla/5.0" },
    });

    const location = res.headers.get("location");
    const watchMatch = location?.match(/[?&]v=([\w-]{6,})/);
    if (watchMatch) {
      return Response.json({ live: true, videoId: watchMatch[1] }, { headers: CACHE });
    }

    if (res.status === 200) {
      const html = await res.text();
      const isLive = /"isLive":true|"style":"LIVE"/.test(html);
      const videoIdMatch = html.match(/"videoId":"([\w-]{6,})"/);
      if (isLive && videoIdMatch) {
        return Response.json({ live: true, videoId: videoIdMatch[1] }, { headers: CACHE });
      }
    }

    return Response.json({ live: false }, { headers: CACHE });
  } catch {
    return Response.json({ live: false, error: "lookup failed" }, { status: 502 });
  }
}
