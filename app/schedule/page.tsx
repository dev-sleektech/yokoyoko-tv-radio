import type { Metadata } from "next";
import { schedule } from "@/lib/data";

export const metadata: Metadata = {
  title: "Program Schedule",
  description: "See what's on air throughout the week.",
};

export default function SchedulePage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-brand">
        Weekly Lineup
      </p>
      <h1 className="mb-10 text-3xl font-extrabold sm:text-4xl">
        Program Schedule
      </h1>

      <div className="grid gap-6 md:grid-cols-2">
        {schedule.map((day) => (
          <div
            key={day.day}
            className="rounded-2xl border border-border bg-surface p-6"
          >
            <h2 className="mb-4 text-lg font-bold text-brand">{day.day}</h2>
            <ul className="divide-y divide-border">
              {day.slots.map((slot) => (
                <li key={slot.time} className="flex items-center justify-between gap-4 py-3">
                  <span className="text-sm font-medium text-foreground/60">
                    {slot.time}
                  </span>
                  <div className="text-right">
                    <p className="font-semibold">{slot.show}</p>
                    <p className="text-sm text-foreground/50">with {slot.host}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
