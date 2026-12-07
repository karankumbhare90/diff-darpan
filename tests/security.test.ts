import { describe, expect, it } from "vitest";
import { SlidingWindowRateLimiter } from "../src/lib/security/rate-limit";
import { getSafeCallbackUrl, sanitizeText } from "../src/lib/security/sanitize";

describe("SlidingWindowRateLimiter", () => {
  it("allows requests up to maxRequests and blocks excess", () => {
    const limiter = new SlidingWindowRateLimiter({ maxRequests: 3, windowMs: 1000 });
    const t0 = 10_000;

    expect(limiter.check("user-1", t0).allowed).toBe(true);
    expect(limiter.check("user-1", t0 + 100).allowed).toBe(true);
    expect(limiter.check("user-1", t0 + 200).allowed).toBe(true);

    const blocked = limiter.check("user-1", t0 + 300);
    expect(blocked.allowed).toBe(false);
    expect(blocked.remaining).toBe(0);

    // After window expires, requests are allowed again
    expect(limiter.check("user-1", t0 + 1200).allowed).toBe(true);
  });

  it("handles 1500+ concurrent user keys cleanly", () => {
    const limiter = new SlidingWindowRateLimiter({
      maxRequests: 5,
      windowMs: 1000,
      maxKeys: 1000,
    });
    const t0 = 20_000;

    for (let i = 0; i < 1500; i++) {
      const res = limiter.check(`user-${i}`, t0 + i);
      expect(res.allowed).toBe(true);
    }
  });
});

describe("getSafeCallbackUrl", () => {
  it("allows safe relative paths", () => {
    expect(getSafeCallbackUrl("/dashboard")).toBe("/dashboard");
    expect(getSafeCallbackUrl("/reviews/42")).toBe("/reviews/42");
  });

  it("blocks open-redirect and javascript: URLs", () => {
    expect(getSafeCallbackUrl("https://evil.com")).toBe("/dashboard");
    expect(getSafeCallbackUrl("//evil.com")).toBe("/dashboard");
    expect(getSafeCallbackUrl("/\\evil.com")).toBe("/dashboard");
    expect(getSafeCallbackUrl("javascript:alert(1)")).toBe("/dashboard");
    expect(getSafeCallbackUrl(undefined)).toBe("/dashboard");
  });
});

describe("sanitizeText", () => {
  it("strips angle brackets and control characters", () => {
    expect(sanitizeText("<script>alert(1)</script>Hello\u0000")).toBe(
      "scriptalert(1)/scriptHello"
    );
  });
});
