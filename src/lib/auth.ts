import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GitHubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import { prisma } from "@/lib/prisma";

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID ?? "",
      clientSecret: process.env.GITHUB_CLIENT_SECRET ?? "",
      authorization: {
        params: {
          scope: "read:user user:email repo",
        },
      },
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),
    CredentialsProvider({
      name: "Email & Password",
      credentials: {
        name: { label: "Full name", type: "text" },
        email: { label: "Work email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const email = credentials?.email?.trim();
        const password = credentials?.password;
        if (!email || !password || password.length < 6) {
          return null;
        }
        return {
          id: email,
          name: credentials?.name?.trim() || email.split("@")[0],
          email,
        };
      },
    }),
  ],
  pages: {
    signIn: "/sign-in",
    error: "/sign-in",
  },
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  callbacks: {
    async jwt({ token, account, user }) {
      const email = (user?.email ?? token.email)?.trim();

      if (account) {
        token.provider = account.provider;
        if (account.provider === "github" && account.access_token) {
          token.accessToken = account.access_token;
          if (email) {
            try {
              await prisma.user.upsert({
                where: { email },
                update: {
                  name: user?.name ?? token.name ?? email.split("@")[0],
                  githubAccessToken: account.access_token,
                },
                create: {
                  email,
                  name: user?.name ?? token.name ?? email.split("@")[0],
                  githubAccessToken: account.access_token,
                },
              });
            } catch {
              // Do not block sign-in if DB is unavailable
            }
          }
        }
      }

      // Restore persisted GitHub token when signing in with Google/Credentials
      if (!token.accessToken && email) {
        try {
          const dbUser = await prisma.user.findUnique({
            where: { email },
            select: { githubAccessToken: true },
          });
          if (dbUser?.githubAccessToken) {
            token.accessToken = dbUser.githubAccessToken;
          }
        } catch {
          // Ignore DB lookup errors
        }
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user && token.sub) {
        (session.user as { id?: string }).id = token.sub;
      }
      if (typeof token.accessToken === "string") {
        (session as { accessToken?: string }).accessToken = token.accessToken;
      }
      return session;
    },
  },
};
