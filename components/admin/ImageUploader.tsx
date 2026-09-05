"use client";

import { useId, useState } from "react";
import { upload } from "@vercel/blob/client";

type Props = {
  name: string;
  label: string;
  kind?: "image" | "audio";
  defaultValue?: string | null;
};

/**
 * Uploads a file to Vercel Blob and reports the resulting URL through a hidden
 * form field named `name` — the parent <form> just reads it like any other
 * input. Always keeps a manual "paste a URL instead" fallback, in case Blob
 * isn't configured or the admin already has a hosted file elsewhere.
 */
export default function ImageUploader({ name, label, kind = "image", defaultValue }: Props) {
  const [url, setUrl] = useState(defaultValue ?? "");
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const inputId = useId();

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);
    setProgress(0);
    try {
      const blob = await upload(file.name, file, {
        access: "public",
        handleUploadUrl: "/api/admin/upload",
        clientPayload: kind,
        onUploadProgress: ({ percentage }) => setProgress(percentage),
      });
      setUrl(blob.url);
    } catch {
      setError("Upload failed. You can paste a URL below instead.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  return (
    <div className="space-y-2">
      <label htmlFor={inputId} className="block text-sm font-medium text-foreground/80">
        {label}
      </label>

      {kind === "image" && url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={url} alt="" className="h-24 w-auto rounded-lg border border-border object-cover" />
      )}
      {kind === "audio" && url && <audio controls src={url} className="w-full" />}

      <input
        id={inputId}
        type="file"
        accept={kind === "audio" ? "audio/*" : "image/*"}
        onChange={handleFileChange}
        disabled={uploading}
        className="block w-full text-sm text-foreground/70 file:mr-3 file:rounded-full file:border-0 file:bg-foreground file:px-4 file:py-2 file:text-sm file:font-medium file:text-background hover:file:opacity-90"
      />
      {uploading && <p className="text-xs text-foreground/50">Uploading… {progress}%</p>}
      {error && <p className="text-xs text-brand">{error}</p>}

      <input
        type="url"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="…or paste a URL instead"
        className="block w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm"
      />
      <input type="hidden" name={name} value={url} />
    </div>
  );
}
