import { weddingConfig } from "./wedding-config";

/** The exact instant of the wedding, computed in the configured timezone (Asia/Kolkata). */
export function getWeddingTarget(): number {
  const { date, time, timezoneOffset } = weddingConfig;
  return new Date(`${date}T${time ?? "00:00"}:00${timezoneOffset}`).getTime();
}

export interface Remaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
}

export function getRemaining(now: number = Date.now(), target: number = getWeddingTarget()): Remaining {
  const diff = Math.max(0, target - now);
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff % 86_400_000) / 3_600_000),
    minutes: Math.floor((diff % 3_600_000) / 60_000),
    seconds: Math.floor((diff % 60_000) / 1000),
    done: diff === 0,
  };
}
