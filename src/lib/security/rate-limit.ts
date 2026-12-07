export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: number;
}

export class SlidingWindowRateLimiter {
  private readonly store = new Map<string, number[]>();
  private readonly maxRequests: number;
  private readonly windowMs: number;
  private readonly maxKeys: number;

  constructor(options?: {
    maxRequests?: number;
    windowMs?: number;
    maxKeys?: number;
  }) {
    this.maxRequests = options?.maxRequests ?? 60;
    this.windowMs = options?.windowMs ?? 60_000;
    this.maxKeys = options?.maxKeys ?? 10_000;
  }

  check(key: string, now: number = Date.now()): RateLimitResult {
    const windowStart = now - this.windowMs;
    const timestamps = this.store.get(key) ?? [];
    const active = timestamps.filter((ts) => ts > windowStart);

    if (active.length >= this.maxRequests) {
      this.store.set(key, active);
      return {
        allowed: false,
        remaining: 0,
        resetAt: active[0] + this.windowMs,
      };
    }

    active.push(now);
    this.store.set(key, active);

    // Prevent unbounded memory growth under high-scale traffic
    if (this.store.size > this.maxKeys) {
      this.prune(windowStart);
    }

    return {
      allowed: true,
      remaining: Math.max(0, this.maxRequests - active.length),
      resetAt: now + this.windowMs,
    };
  }

  private prune(windowStart: number): void {
    for (const [k, timestamps] of this.store.entries()) {
      const active = timestamps.filter((ts) => ts > windowStart);
      if (active.length === 0) {
        this.store.delete(k);
      } else {
        this.store.set(k, active);
      }
    }
  }
}
