import { prisma } from "@/lib/prisma";
import { WEEKDAYS, WEEKDAY_LABELS } from "@/lib/weekday";
import { AdPlacement } from "@/lib/generated/prisma/client";
import AdSlot from "@/components/AdSlot";
import { pageMetadata } from "@/lib/seo";
// Rebuilt at most every 10 minutes so advert flight dates (and today's
// schedule on the homepage) take effect without anyone saving in the admin.
export const revalidate = 600;

export const metadata = pageMetadata({
  title: "Program Schedule",
  description: "See what's on air throughout the week.",
  path: "/schedule",
});

export default async function SchedulePage() {
  const slots = await prisma.scheduleSlot.findMany({ orderBy: [{ day: "asc" }, { order: "asc" }] });
  const byDay = Object.groupBy(slots, (slot) => slot.day);

  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <h1 className="font-serif text-4xl italic sm:text-5xl">Program Schedule</h1>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_280px]">
        <div className="grid gap-6 md:grid-cols-2">
          {WEEKDAYS.map((day) => {
            const daySlots = byDay[day] ?? [];
            return (
              <div key={day} className="rounded-2xl border border-border bg-surface p-6">
                <h2 className="mb-4 text-lg font-bold text-brand">{WEEKDAY_LABELS[day]}</h2>
                {daySlots.length === 0 ? (
                  <p className="text-sm text-foreground/45">No shows scheduled.</p>
                ) : (
                  <ul className="divide-y divide-border">
                    {daySlots.map((slot) => (
                      <li key={slot.id} className="flex items-center justify-between gap-4 py-3">
                        <span className="text-sm font-medium text-foreground/60">
                          {slot.startTime} – {slot.endTime}
                        </span>
                        <div className="text-right">
                          <p className="font-semibold">{slot.show}</p>
                          <p className="text-sm text-foreground/45">with {slot.host}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <AdSlot placement={AdPlacement.SCHEDULE_SIDEBAR} />
        </div>
      </div>
    </div>
  );
}
