import Link from "next/link";
import { prisma } from "@/lib/prisma";
import AdminPageHeader from "@/components/admin/AdminPageHeader";

export default async function AdminDashboardPage() {
  const [activeAdverts, publishedNews, publishedPodcasts, scheduleSlots, causes] = await Promise.all([
    prisma.advert.count({ where: { active: true } }),
    prisma.newsPost.count({ where: { published: true } }),
    prisma.podcastEpisode.count({ where: { published: true } }),
    prisma.scheduleSlot.count(),
    prisma.foundationCause.count(),
  ]);

  const cards = [
    { label: "Active Adverts", value: activeAdverts, href: "/admin/adverts" },
    { label: "Published News", value: publishedNews, href: "/admin/news" },
    { label: "Published Podcasts", value: publishedPodcasts, href: "/admin/podcasts" },
    { label: "Schedule Slots", value: scheduleSlots, href: "/admin/schedule" },
    { label: "Foundation Causes", value: causes, href: "/admin/foundation" },
  ];

  return (
    <div>
      <AdminPageHeader title="Dashboard" description="An overview of what's live on the site." />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="rounded-2xl border border-border bg-surface p-5 transition-colors hover:bg-surface-2"
          >
            <p className="text-3xl font-semibold">{card.value}</p>
            <p className="mt-1 text-sm text-foreground/60">{card.label}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
