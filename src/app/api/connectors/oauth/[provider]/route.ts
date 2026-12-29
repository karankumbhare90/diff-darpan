import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

const OAUTH_CONFIG: Record<
  string,
  { authUrl: string; clientIdEnv: string; scope: string }
> = {
  slack: {
    authUrl: "https://slack.com/oauth/v2/authorize",
    clientIdEnv: "SLACK_CLIENT_ID",
    scope: "incoming-webhook,chat:write",
  },
  discord: {
    authUrl: "https://discord.com/api/oauth2/authorize",
    clientIdEnv: "DISCORD_CLIENT_ID",
    scope: "webhook.incoming",
  },
  gmail: {
    authUrl: "https://accounts.google.com/o/oauth2/v2/auth",
    clientIdEnv: "GOOGLE_CLIENT_ID",
    scope: "https://www.googleapis.com/auth/gmail.send",
  },
};

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ provider: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.redirect(new URL("/sign-in", req.url));
  }

  const { provider } = await context.params;
  const config = OAUTH_CONFIG[provider];
  if (!config) {
    return NextResponse.json({ error: "Unsupported provider" }, { status: 400 });
  }

  const clientId = process.env[config.clientIdEnv];
  if (!clientId) {
    return NextResponse.redirect(
      new URL(
        `/settings?tab=notifications&oauth=unconfigured&provider=${provider}`,
        req.url
      )
    );
  }

  const redirectUri = `${req.nextUrl.origin}/api/connectors/oauth/${provider}/callback`;
  const url = new URL(config.authUrl);
  url.searchParams.set("client_id", clientId);
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("scope", config.scope);
  url.searchParams.set("response_type", "code");

  return NextResponse.redirect(url);
}
