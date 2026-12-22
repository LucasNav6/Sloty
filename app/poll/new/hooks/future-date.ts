import dayjs, { type Dayjs } from "dayjs";
import utc from "dayjs/plugin/utc";
import timezonePlugin from "dayjs/plugin/timezone";

dayjs.extend(utc);
dayjs.extend(timezonePlugin);

export function isFutureDate(
  date: Dayjs,
  now: Dayjs,
  timezone: string,
): boolean {
  return (
    date.isValid() &&
    now.isValid() &&
    date.format("YYYY-MM-DD") >= now.tz(timezone).format("YYYY-MM-DD")
  );
}
