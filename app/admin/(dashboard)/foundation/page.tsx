import { requireAdmin } from "@/lib/admin-guard";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/settings";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import DeleteButton from "@/components/admin/DeleteButton";
import FoundationSettingsForm from "@/components/admin/FoundationSettingsForm";
import { deleteFoundationCause } from "@/lib/actions/foundation";

export default async function FoundationAdminPage() {
  await requireAdmin(); // per-page check, independent of middleware and layout
  const [settings, causes] = await Promise.all([
    getSiteSettings(),
    prisma.foundationCause.findMany({ orderBy: { order: "asc" } }),
  ]);

  return (
    <div>
      <AdminPageHeader title="Foundation" description="Mission, tagline, donate settings, and causes." />

      <FoundationSettingsForm settings={settings} />

      <div className="mt-10">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-foreground/60">Causes</h2>
          <Link href="/admin/foundation/causes/new" className="text-sm font-semibold text-brand hover:underline">
            + Add Cause
          </Link>
        </div>

        {causes.length === 0 ? (
          <p className="text-sm text-foreground/60">No causes yet.</p>
        ) : (
          <div className="space-y-3">
            {causes.map((cause) => (
              <div key={cause.id} className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-4">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{cause.title}</p>
                  <p className="truncate text-xs text-foreground/60">{cause.description}</p>
                </div>
                <div className="flex shrink-0 items-center gap-4">
                  <Link
                    href={`/admin/foundation/causes/${cause.id}/edit`}
                    className="text-sm font-medium text-foreground/70 hover:text-foreground"
                  >
                    Edit
                  </Link>
                  <DeleteButton action={deleteFoundationCause.bind(null, cause.id)} confirmText={`Delete "${cause.title}"?`} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
