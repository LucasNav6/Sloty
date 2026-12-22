import type { DayAvailability } from "../types/field";
import { isValidTimeRange } from "./valid-time-range";

export function hasOverlappingRanges(
  availability: readonly DayAvailability[],
  timezone: string,
): boolean {
  const ranges = availability
    .filter((row) => isValidTimeRange(row, timezone))
    .map(({ date, timeRange: [start, end] }) => ({
      date: date.format("YYYY-MM-DD"),
      start: start.format("HH:mm"),
      end: end.format("HH:mm"),
    }))
    .sort(
      (a, b) => a.date.localeCompare(b.date) || a.start.localeCompare(b.start),
    );

  return ranges.some((range, index) => {
    const next = ranges[index + 1];
    return next?.date === range.date && next.start < range.end;
  });
}
