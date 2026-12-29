import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ provider: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.redirect(new URL("/sign-in", req.url));
  }

  const { provider } = await context.params;
  const code = req.nextUrl.searchParams.get("code");
  if (!code) {
    return NextResponse.redirect(
      new URL(
        `/settings?tab=notifications&oauth=error&provider=${provider}`,
        req.url
      )
    );
  }

  return NextResponse.redirect(
    new URL(
      `/settings?tab=notifications&oauth=connected&provider=${provider}`,
      req.url
    )
  );
}
