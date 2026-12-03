import { requireAdmin } from "@/lib/admin-guard";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import { ADMIN_SECTIONS } from "@/components/admin/nav-config";
import { formatDate, formatUsd } from "@/lib/format";

export default async function AdminDashboardPage() {
  await requireAdmin(); // per-page check, independent of middleware and layout
  const [activeAdverts, publishedNews, publishedPodcasts, scheduleSlots, causes, donationTotal, recentDonations] =
    await Promise.all([
      prisma.advert.count({ where: { active: true } }),
      prisma.newsPost.count({ where: { published: true } }),
      prisma.podcastEpisode.count({ where: { published: true } }),
      prisma.scheduleSlot.count(),
      prisma.foundationCause.count(),
      prisma.donation.aggregate({ _sum: { amountCents: true } }),
      prisma.donation.findMany({ orderBy: { donatedAt: "desc" }, take: 6 }),
    ]);

  const bySection = Object.fromEntries(ADMIN_SECTIONS.map((s) => [s.href, s]));

  const cards = [
    { label: "Active Adverts", value: activeAdverts, href: "/admin/adverts" },
    { label: "Published News", value: publishedNews, href: "/admin/news" },
    { label: "Published Podcasts", value: publishedPodcasts, href: "/admin/podcasts" },
    { label: "Schedule Slots", value: scheduleSlots, href: "/admin/schedule" },
    { label: "Foundation Causes", value: causes, href: "/admin/foundation" },
    { label: "Total Raised", value: formatUsd(donationTotal._sum.amountCents ?? 0), href: "/admin/donations" },
  ];

  return (
    <div>
      <AdminPageHeader title="Dashboard" description="An overview of what's live on the site." />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {cards.map((card) => {
          const section = bySection[card.href];
          return (
            <Link
              key={card.href}
              href={card.href}
              className="rounded-2xl border border-border bg-surface p-5 transition-colors hover:bg-surface-2"
            >
              <span className={`flex h-9 w-9 items-center justify-center rounded-full ${section.badgeClass}`}>
                {section.icon}
              </span>
              <p className="mt-4 text-3xl font-semibold">{card.value}</p>
              <p className="mt-1 text-sm text-foreground/60">{card.label}</p>
            </Link>
          );
        })}
      </div>

      <div className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-foreground/60">Recent Donation Activity</h2>
          <Link href="/admin/donations" className="text-sm font-semibold text-brand hover:underline">
            View all →
          </Link>
        </div>

        {recentDonations.length === 0 ? (
          <p className="text-sm text-foreground/55">No donations logged yet.</p>
        ) : (
          <div className="space-y-2">
            {recentDonations.map((d) => (
              <div key={d.id} className="flex items-center gap-4 rounded-xl border border-border bg-surface p-4">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{d.donorName}</p>
                  <p className="text-xs text-foreground/55">
                    {formatDate(d.donatedAt)}
                    {d.location ? ` · ${d.location}` : ""}
                  </p>
                </div>
                <span className="shrink-0 font-semibold text-teal-600">{formatUsd(d.amountCents)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
