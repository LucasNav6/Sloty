import dayjs, { type Dayjs } from "dayjs";
import utc from "dayjs/plugin/utc";
import timezonePlugin from "dayjs/plugin/timezone";
import type { DayAvailability } from "../types/field";

dayjs.extend(utc);
dayjs.extend(timezonePlugin);

export function isFutureTime(row: DayAvailability, now: Dayjs, timezone: string): boolean {
  const [start] = row.timeRange;
  if (!row.date.isValid() || !start.isValid()) return false;

  const local = `${row.date.format("YYYY-MM-DD")} ${start.format("HH:mm")}`;
  const time = dayjs.tz(local, timezone);
  return time.format("YYYY-MM-DD HH:mm") === local && time.isAfter(now);
}
