import { NextRequest, NextResponse } from "next/server";
import NextAuth from "next-auth";
import { authOptions } from "@/lib/auth";
import { SlidingWindowRateLimiter } from "@/lib/security/rate-limit";

const authRateLimiter = new SlidingWindowRateLimiter({
  maxRequests: 30,
  windowMs: 60_000,
  maxKeys: 10_000,
});

const nextAuthHandler = NextAuth(authOptions);

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return req.headers.get("x-real-ip") ?? "unknown";
}

async function handleWithRateLimit(
  req: NextRequest,
  context: { params: Promise<{ nextauth: string[] }> }
) {
  const ip = getClientIp(req);
  const result = authRateLimiter.check(`auth:${ip}`);

  if (!result.allowed) {
    const retryAfterSec = Math.max(1, Math.ceil((result.resetAt - Date.now()) / 1000));
    return NextResponse.json(
      { error: "Too many authentication requests. Please try again shortly." },
      {
        status: 429,
        headers: { "Retry-After": String(retryAfterSec) },
      }
    );
  }

  return nextAuthHandler(req, context);
}

export { handleWithRateLimit as GET, handleWithRateLimit as POST };
