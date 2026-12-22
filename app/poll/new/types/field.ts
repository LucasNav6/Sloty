import type { Dayjs } from "dayjs";

export type InformationFieldType = {
  title: string;
  description?: string;
  durationInMinutes: 30 | 60 | 90;
  timezone: string;
};

export type DayAvailability = {
  date: Dayjs;
  timeRange: [start: Dayjs, end: Dayjs];
};

export type AvailabilityFieldType = {
  availability: DayAvailability[];
};

export type PollFieldType = InformationFieldType & AvailabilityFieldType;
