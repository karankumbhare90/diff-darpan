import Link from "next/link";
import { GitPullRequest } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { siteConfig } from "@/lib/config";

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="flex justify-center">
          <Logo href="/" />
        </div>

        <div className="rounded-xl bg-card border border-border p-6 md:p-8 space-y-5">
          <div className="space-y-1.5">
            <h1 className="text-[24px] leading-[32px] font-bold tracking-[-0.02em] text-ink">
              Create your account
            </h1>
            <p className="text-[14px] leading-[22px] text-muted-foreground">
              Start reviewing React pull requests in minutes.
            </p>
          </div>

          <form action="/api/auth/signin/github" method="POST">
            <input type="hidden" name="callbackUrl" value="/dashboard" />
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
              or register with email
            </span>
            <div className="flex-grow border-t border-border" />
          </div>

          <form action="/api/auth/callback/credentials" method="POST" className="space-y-4">
            <input type="hidden" name="callbackUrl" value="/dashboard" />

            <label className="flex flex-col">
              <span className="text-[14px] font-medium text-ink mb-1.5">
                Full name <span className="text-destructive">*</span>
              </span>
              <input
                type="text"
                name="name"
                required
                autoComplete="name"
                placeholder="Ananya Sharma"
                className="h-10 px-3 rounded-lg bg-card border border-border text-[14px] text-foreground placeholder:text-faint focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              />
            </label>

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

            <label className="flex flex-col">
              <span className="text-[14px] font-medium text-ink mb-1.5">
                Workspace or GitHub organization
              </span>
              <input
                type="text"
                name="workspace"
                placeholder="sample-org"
                className="h-10 px-3 rounded-lg bg-card border border-border text-[14px] text-foreground placeholder:text-faint focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              />
              <span className="text-[12px] text-muted-foreground mt-1">
                You can connect repositories after creating your workspace.
              </span>
            </label>

            <label className="flex flex-col">
              <span className="text-[14px] font-medium text-ink mb-1.5">
                Password <span className="text-destructive">*</span>
              </span>
              <input
                type="password"
                name="password"
                required
                minLength={12}
                autoComplete="new-password"
                placeholder="At least 12 characters"
                className="h-10 px-3 rounded-lg bg-card border border-border text-[14px] text-foreground placeholder:text-faint focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              />
              <span className="text-[12px] text-muted-foreground mt-1">
                Use 12 or more characters with letters and numbers.
              </span>
            </label>

            <button
              type="submit"
              className="w-full inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-[14px] font-semibold text-white hover:bg-primary-hover active:scale-[0.98] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Create Account
            </button>
          </form>

          <p className="text-center text-[12px] text-muted-foreground">
            By creating an account, you agree to our{" "}
            <Link href="/" className="text-primary hover:underline">
              Terms
            </Link>{" "}
            and{" "}
            <Link href="/" className="text-primary hover:underline">
              Privacy Policy
            </Link>
            .
          </p>

          <p className="text-center text-[13px] text-muted-foreground">
            Already have an account?{" "}
            <Link
              href="/sign-in"
              className="font-medium text-primary hover:text-primary-hover hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>

        <p className="text-center text-[12px] text-muted-foreground">
          © 2026 {siteConfig.siteName}. Built for React teams.
        </p>
      </div>
    </div>
  );
}
