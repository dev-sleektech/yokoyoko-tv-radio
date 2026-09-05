import { NextResponse } from "next/server";
import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { cookies } from "next/headers";
import { SESSION_COOKIE_NAME, verifySession } from "@/lib/admin-session";

const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"];
const AUDIO_TYPES = ["audio/mpeg", "audio/mp4", "audio/wav", "audio/ogg", "audio/x-m4a"];

export async function POST(request: Request) {
  const body = (await request.json()) as HandleUploadBody;

  try {
    const jsonResponse = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname, clientPayload) => {
        const session = await verifySession((await cookies()).get(SESSION_COOKIE_NAME)?.value);
        if (!session) throw new Error("Not authorized");

        const kind = clientPayload === "audio" ? "audio" : "image";
        return {
          allowedContentTypes: kind === "audio" ? AUDIO_TYPES : IMAGE_TYPES,
          addRandomSuffix: true,
          maximumSizeInBytes: kind === "audio" ? 100 * 1024 * 1024 : 10 * 1024 * 1024,
        };
      },
      onUploadCompleted: async ({ blob }) => {
        console.log("Blob uploaded:", blob.url);
      },
    });

    return NextResponse.json(jsonResponse);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Upload failed" },
      { status: 400 },
    );
  }
}
