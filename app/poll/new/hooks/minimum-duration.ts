import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezonePlugin from "dayjs/plugin/timezone";
import type { DayAvailability, InformationFieldType } from "../types/field";
import { isValidTimeRange } from "./valid-time-range";

dayjs.extend(utc);
dayjs.extend(timezonePlugin);

export function hasMinimumDuration(
  row: DayAvailability,
  durationInminutes: InformationFieldType["durationInMinutes"],
  timezone: string,
): boolean {
  if (!isValidTimeRange(row, timezone)) return false;

  const date = row.date.format("YYYY-MM-DD");
  const [from, to] = row.timeRange;
  const start = dayjs.tz(`${date} ${from.format("HH:mm")}`, timezone);
  const end = dayjs.tz(`${date} ${to.format("HH:mm")}`, timezone);
  return end.diff(start, "minute") >= durationInminutes;
}
