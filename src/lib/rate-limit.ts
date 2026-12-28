const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 8;

const hits = new Map<string, number[]>();

export function allowContactAttempt(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  return true;
}
