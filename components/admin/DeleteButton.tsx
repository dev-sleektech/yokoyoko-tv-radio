"use client";

import { useTransition } from "react";

export default function DeleteButton({
  action,
  confirmText = "Delete this item? This can't be undone.",
}: {
  action: () => Promise<void>;
  confirmText?: string;
}) {
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => {
        if (window.confirm(confirmText)) {
          startTransition(() => action());
        }
      }}
      className="text-sm font-medium text-brand transition-opacity hover:opacity-75 disabled:opacity-50"
    >
      {pending ? "Deleting…" : "Delete"}
    </button>
  );
}
