export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString("en-ZA", { year: "numeric", month: "long", day: "numeric" });
}

export function formatDuration(minutes: number | null | undefined): string | null {
  if (!minutes) return null;
  return `${minutes} min`;
}
