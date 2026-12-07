# DiffDarpan

**Catch React bugs before a human reviewer has to.**

DiffDarpan is a GitHub App and web dashboard that reviews React, TypeScript, and JavaScript pull requests with **static analysis first and AI second**.

## Architecture & Principles

- **Static First, AI Second:** Deterministic AST (TypeScript Compiler API + Babel) and ESLint rules detect bugs. The AI layer only explains surviving findings and suggests minimal fixes—it never creates, hides, or alters severity.
- **One Grouped Review:** Posts a single, structured review comment per pull request instead of spamming individual notifications.
- **Configurable:** Site name, review limits, and AI token caps are driven by environment variables (`src/lib/config.ts`).

## Tech Stack

- **Frontend & API:** Next.js App Router, TypeScript (strict), Tailwind CSS v4
- **Database:** PostgreSQL + Prisma (`prisma/schema.prisma`)
- **Auth:** NextAuth.js (GitHub OAuth)
- **Testing:** Vitest (`npm test`)

## Getting Started

1. Copy `.env.example` to `.env.local` and fill in your values.
2. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```
3. Generate the Prisma client:
   ```bash
   npx prisma generate
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```

## Verification & CI/CD

Every PR runs:

- `npm run typecheck`
- `npm run lint`
- `npm run test`
- `npm run build`
