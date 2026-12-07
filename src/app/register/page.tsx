import Link from "next/link";
import { CredentialsForm } from "@/components/auth/CredentialsForm";
import { OAuthButtons } from "@/components/auth/OAuthButtons";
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

          <OAuthButtons callbackUrl="/dashboard" />

          <div className="relative flex items-center py-1">
            <div className="flex-grow border-t border-border" />
            <span className="mx-3 shrink-0 text-[12px] text-muted-foreground">
              or register with email
            </span>
            <div className="flex-grow border-t border-border" />
          </div>

          <CredentialsForm mode="register" callbackUrl="/dashboard" />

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
