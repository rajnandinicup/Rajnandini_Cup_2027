import { site } from "@/content/site";

export type SeasonPhase = "tba" | "upcoming" | "live" | "concluded";

const IST = "+05:30";

export function seasonStart(): Date | null {
  const { startDate, firstBallTime } = site.season;
  if (!startDate) return null;
  return new Date(`${startDate}T${firstBallTime || "00:00"}:00${IST}`);
}

export function seasonEnd(): Date | null {
  const { endDate, startDate } = site.season;
  const d = endDate || startDate;
  if (!d) return null;
  return new Date(`${d}T23:59:59${IST}`);
}

export function getPhase(now: Date = new Date()): SeasonPhase {
  const start = seasonStart();
  const end = seasonEnd();
  if (!start || !end) return "tba";
  const dayStart = new Date(`${site.season.startDate}T00:00:00${IST}`);
  if (now < dayStart) return "upcoming";
  if (now <= end) return "live";
  return "concluded";
}

export function formatDateRange(): string {
  const { startDate, endDate } = site.season;
  if (!startDate) return "Dates to be announced";
  const opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", timeZone: "Asia/Kolkata" };
  const s = new Date(`${startDate}T12:00:00${IST}`);
  if (!endDate || endDate === startDate) return s.toLocaleDateString("en-IN", { ...opts, year: "numeric" });
  const e = new Date(`${endDate}T12:00:00${IST}`);
  return `${s.toLocaleDateString("en-IN", opts)} to ${e.toLocaleDateString("en-IN", { ...opts, year: "numeric" })}`;
}

export function seasonTitle(): string {
  return `Season ${site.season.number}${site.season.year ? ` (${site.season.year})` : ""}`;
}
