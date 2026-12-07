"use client";

import { useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";

export function CredentialsForm({
  mode,
  callbackUrl = "/dashboard",
}: {
  mode: "sign-in" | "register";
  callbackUrl?: string;
}) {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    const name = String(formData.get("name") ?? "").trim();

    const res = await signIn("credentials", {
      email,
      password,
      name,
      callbackUrl,
      redirect: false,
    });

    if (res?.error) {
      setError("Invalid email or password.");
      setLoading(false);
      return;
    }

    window.location.href = res?.url ?? callbackUrl;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error ? (
        <div
          role="alert"
          className="rounded-lg bg-destructive-bg border border-destructive-border px-4 py-3 text-[13px] text-destructive"
        >
          {error}
        </div>
      ) : null}

      {mode === "register" ? (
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
      ) : null}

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

      {mode === "register" ? (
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
      ) : null}

      <div className="flex flex-col">
        <div className="flex items-center justify-between mb-1.5">
          <label htmlFor={`${mode}-password`} className="text-[14px] font-medium text-ink">
            Password <span className="text-destructive">*</span>
          </label>
          {mode === "sign-in" ? (
            <Link
              href="/sign-in"
              className="text-[12px] font-medium text-primary hover:text-primary-hover hover:underline"
            >
              Forgot password?
            </Link>
          ) : null}
        </div>
        <input
          id={`${mode}-password`}
          type="password"
          name="password"
          required
          minLength={mode === "register" ? 12 : 6}
          autoComplete={mode === "register" ? "new-password" : "current-password"}
          placeholder={mode === "register" ? "At least 12 characters" : "Enter your password"}
          className="h-10 px-3 rounded-lg bg-card border border-border text-[14px] text-foreground placeholder:text-faint focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
        />
        {mode === "register" ? (
          <span className="text-[12px] text-muted-foreground mt-1">
            Use 12 or more characters with letters and numbers.
          </span>
        ) : null}
      </div>

      {mode === "sign-in" ? (
        <label className="inline-flex items-center gap-2 text-[13px] text-foreground cursor-pointer">
          <input
            type="checkbox"
            name="remember"
            className="h-4 w-4 rounded border-border-strong text-primary focus:ring-primary"
          />
          <span>Keep me signed in for 30 days</span>
        </label>
      ) : null}

      <button
        type="submit"
        disabled={loading}
        className="w-full inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-[14px] font-semibold text-white hover:bg-primary-hover active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        {loading
          ? "Please wait..."
          : mode === "register"
            ? "Create Account"
            : "Sign in"}
      </button>
    </form>
  );
}
