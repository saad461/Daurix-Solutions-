import { headers } from "next/headers";

const buckets = new Map<string, number[]>();
const MAX_BUCKETS = 1000;

function pruneExpired(now: number, windowMs: number) {
  if (buckets.size < MAX_BUCKETS) return;
  for (const [key, timestamps] of buckets.entries()) {
    const fresh = timestamps.filter((ts) => now - ts < windowMs);
    if (fresh.length === 0) buckets.delete(key);
    else buckets.set(key, fresh);
  }
}

export function checkRateLimit(
  key: string,
  maxRequests = 6,
  windowMs = 10 * 60 * 1000
): { allowed: boolean; remaining: number } {
  const now = Date.now();
  pruneExpired(now, windowMs);

  const recent = (buckets.get(key) ?? []).filter((ts) => now - ts < windowMs);
  if (recent.length >= maxRequests) {
    buckets.set(key, recent);
    return { allowed: false, remaining: 0 };
  }

  recent.push(now);
  buckets.set(key, recent);
  return { allowed: true, remaining: maxRequests - recent.length };
}

export async function getClientKey(prefix: string): Promise<string> {
  try {
    const headerList = await headers();
    const forwarded = headerList.get("x-forwarded-for");
    const realIp = headerList.get("x-real-ip");
    const ip =
      forwarded?.split(",")[0]?.trim() || realIp?.trim() || "unknown";
    return `${prefix}:${ip.slice(0, 64)}`;
  } catch {
    return `${prefix}:unknown`;
  }
}
