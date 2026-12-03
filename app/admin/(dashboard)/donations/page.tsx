import { requireAdmin } from "@/lib/admin-guard";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import DeleteButton from "@/components/admin/DeleteButton";
import { formatDate, formatUsd } from "@/lib/format";
import { deleteDonation } from "@/lib/actions/donations";

export default async function DonationsPage() {
  await requireAdmin(); // per-page check, independent of middleware and layout
  const [donations, total] = await Promise.all([
    prisma.donation.findMany({ orderBy: { donatedAt: "desc" } }),
    prisma.donation.aggregate({ _sum: { amountCents: true }, _count: true }),
  ]);

  return (
    <div>
      <AdminPageHeader
        title="Donations"
        description="Manual donor ledger: who gave, from where, when, and how much."
        action={
          <Link
            href="/admin/donations/new"
            className="rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background hover:opacity-90"
          >
            + Log Donation
          </Link>
        }
      />

      <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-border bg-surface p-5">
          <p className="text-3xl font-semibold">{formatUsd(total._sum.amountCents ?? 0)}</p>
          <p className="mt-1 text-sm text-foreground/60">Total Raised</p>
        </div>
        <div className="rounded-2xl border border-border bg-surface p-5">
          <p className="text-3xl font-semibold">{total._count}</p>
          <p className="mt-1 text-sm text-foreground/60">Donations Logged</p>
        </div>
      </div>

      {donations.length === 0 ? (
        <p className="text-sm text-foreground/60">No donations logged yet.</p>
      ) : (
        <div className="space-y-3">
          {donations.map((d) => (
            <div key={d.id} className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-4">
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{d.donorName}</p>
                <p className="text-xs text-foreground/60">
                  {formatDate(d.donatedAt)}
                  {d.location ? ` · ${d.location}` : ""}
                  {d.email ? ` · ${d.email}` : ""}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <p className="font-semibold text-emerald-600">{formatUsd(d.amountCents)}</p>
              </div>
              <div className="flex shrink-0 items-center gap-4">
                <Link href={`/admin/donations/${d.id}/edit`} className="text-sm font-medium text-foreground/70 hover:text-foreground">
                  Edit
                </Link>
                <DeleteButton action={deleteDonation.bind(null, d.id)} confirmText={`Delete the donation from "${d.donorName}"?`} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
