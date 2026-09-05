import type { Weekday } from "@/lib/generated/prisma/client";

export const WEEKDAYS: Weekday[] = [
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
  "SATURDAY",
  "SUNDAY",
];

export const WEEKDAY_LABELS: Record<Weekday, string> = {
  MONDAY: "Monday",
  TUESDAY: "Tuesday",
  WEDNESDAY: "Wednesday",
  THURSDAY: "Thursday",
  FRIDAY: "Friday",
  SATURDAY: "Saturday",
  SUNDAY: "Sunday",
};

/** Today's weekday in the station's home timezone, as the Weekday enum value. */
export function getCurrentWeekday(timeZone = "Africa/Johannesburg"): Weekday {
  const name = new Intl.DateTimeFormat("en-US", { timeZone, weekday: "long" }).format(new Date());
  return name.toUpperCase() as Weekday;
}
