import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezonePlugin from "dayjs/plugin/timezone";
import type { DayAvailability } from "../types/field";

dayjs.extend(utc);
dayjs.extend(timezonePlugin);

export function isValidTimeRange(row: DayAvailability, timezone: string): boolean {
  const [start, end] = row.timeRange;
  if (!row.date.isValid() || !start.isValid() || !end.isValid()) return false;

  return (
    start.format("HH:mm") < end.format("HH:mm") &&
    row.timeRange.every((time) => {
      const local = `${row.date.format("YYYY-MM-DD")} ${time.format("HH:mm")}`;
      return dayjs.tz(local, timezone).format("YYYY-MM-DD HH:mm") === local;
    })
  );
}
