import { Suspense } from "react";
import Link from "next/link";
import { GitPullRequest } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { siteConfig } from "@/lib/config";
import { getSafeCallbackUrl } from "@/lib/security/sanitize";

async function SignInCard({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string; error?: string }>;
}) {
  const params = await searchParams;
  const callbackUrl = getSafeCallbackUrl(params.callbackUrl, "/dashboard");
  const hasError = Boolean(params.error);

  return (
    <div className="rounded-xl bg-card border border-border p-6 md:p-8 space-y-5">
      <div className="space-y-1.5">
        <h1 className="text-[24px] leading-[32px] font-bold tracking-[-0.02em] text-ink">
          Sign in to {siteConfig.siteName}
        </h1>
        <p className="text-[14px] leading-[22px] text-muted-foreground">
          {siteConfig.siteTagline}
        </p>
      </div>

      {hasError ? (
        <div
          role="alert"
          className="rounded-lg bg-destructive-bg border border-destructive-border px-4 py-3 text-[13px] text-destructive"
        >
          Authentication failed. Please check your credentials or try GitHub again.
        </div>
      ) : null}

      <form action="/api/auth/signin/github" method="POST">
        <input type="hidden" name="callbackUrl" value={callbackUrl} />
        <button
          type="submit"
          className="w-full inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-card border border-border px-4 text-[14px] font-semibold text-ink hover:bg-background active:scale-[0.98] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <GitPullRequest className="h-4 w-4" strokeWidth={1.8} />
          Continue with GitHub
        </button>
      </form>

      <div className="relative flex items-center py-1">
        <div className="flex-grow border-t border-border" />
        <span className="mx-3 shrink-0 text-[12px] text-muted-foreground">
          or sign in with email
        </span>
        <div className="flex-grow border-t border-border" />
      </div>

      <form action="/api/auth/callback/credentials" method="POST" className="space-y-4">
        <input type="hidden" name="callbackUrl" value={callbackUrl} />

        <label className="flex flex-col">
          <span className="text-[14px] font-medium text-ink mb-1.5">
            Work email <span className="text-destructive">*</span>
          </span>
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder="ananya@sample-org.dev"
            className="h-10 px-3 rounded-lg bg-card border border-border text-[14px] text-foreground placeholder:text-faint focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          />
        </label>

        <div className="flex flex-col">
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="signin-password" className="text-[14px] font-medium text-ink">
              Password <span className="text-destructive">*</span>
            </label>
            <Link
              href="/sign-in"
              className="text-[12px] font-medium text-primary hover:text-primary-hover hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <input
            id="signin-password"
            type="password"
            name="password"
            required
            autoComplete="current-password"
            placeholder="Enter your password"
            className="h-10 px-3 rounded-lg bg-card border border-border text-[14px] text-foreground placeholder:text-faint focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          />
        </div>

        <label className="inline-flex items-center gap-2 text-[13px] text-foreground cursor-pointer">
          <input
            type="checkbox"
            name="remember"
            className="h-4 w-4 rounded border-border-strong text-primary focus:ring-primary"
          />
          <span>Keep me signed in for 30 days</span>
        </label>

        <button
          type="submit"
          className="w-full inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-[14px] font-semibold text-white hover:bg-primary-hover active:scale-[0.98] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          Sign in to {siteConfig.siteName}
        </button>
      </form>

      <p className="text-center text-[13px] text-muted-foreground pt-1">
        New to {siteConfig.siteName}?{" "}
        <Link
          href="/register"
          className="font-medium text-primary hover:text-primary-hover hover:underline"
        >
          Create an account
        </Link>
      </p>
    </div>
  );
}

export default function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string; error?: string }>;
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="flex justify-center">
          <Logo href="/" />
        </div>
        <Suspense
          fallback={
            <div className="rounded-xl bg-card border border-border p-6 md:p-8 h-96 animate-pulse" />
          }
        >
          <SignInCard searchParams={searchParams} />
        </Suspense>
        <p className="text-center text-[12px] text-muted-foreground">
          © 2026 {siteConfig.siteName}. Built for React teams.
        </p>
      </div>
    </div>
  );
}
