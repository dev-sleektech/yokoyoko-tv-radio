export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const channelId = new URL(request.url).searchParams.get("channelId");

  if (!channelId) {
    return Response.json({ live: false, error: "missing channelId" }, { status: 400 });
  }

  try {
    const res = await fetch(`https://www.youtube.com/channel/${channelId}/live`, {
      redirect: "manual",
      headers: { "User-Agent": "Mozilla/5.0" },
    });

    const location = res.headers.get("location");
    const watchMatch = location?.match(/[?&]v=([\w-]{6,})/);
    if (watchMatch) {
      return Response.json({ live: true, videoId: watchMatch[1] });
    }

    if (res.status === 200) {
      const html = await res.text();
      const isLive = /"isLive":true|"style":"LIVE"/.test(html);
      const videoIdMatch = html.match(/"videoId":"([\w-]{6,})"/);
      if (isLive && videoIdMatch) {
        return Response.json({ live: true, videoId: videoIdMatch[1] });
      }
    }

    return Response.json({ live: false });
  } catch {
    return Response.json({ live: false, error: "lookup failed" }, { status: 502 });
  }
}
