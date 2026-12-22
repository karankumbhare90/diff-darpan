"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { GitPullRequest } from "lucide-react";

export function ConnectGitHubButton({
  callbackUrl = "/repositories",
  label = "Connect GitHub",
}: {
  callbackUrl?: string;
  label?: string;
}) {
  const [loading, setLoading] = useState(false);

  const handleConnect = async () => {
    setLoading(true);
    await signIn("github", { callbackUrl });
  };

  return (
    <button
      type="button"
      disabled={loading}
      onClick={handleConnect}
      className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-[14px] font-semibold text-white hover:bg-primary-hover active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
    >
      <GitPullRequest className="h-4 w-4" strokeWidth={1.8} />
      {loading ? "Connecting to GitHub..." : label}
    </button>
  );
}
