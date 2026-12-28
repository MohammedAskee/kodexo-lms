# Kodexo LMS

Kodexo is a full-stack course platform for publishing, selling, and completing online courses. It includes a public course catalog, role-aware admin tools, student dashboards, rich course content, media uploads, email verification, payments, and enrollment progress tracking.

## Features

- GitHub and email OTP authentication
- Admin and student areas with protected routes
- Course, chapter, and lesson management
- Draft, published, and archived course statuses
- Rich-text lesson descriptions
- Course thumbnails, lesson thumbnails, and video uploads
- Stripe checkout and webhook-based enrollment activation
- Student enrollment and lesson progress tracking
- Enrollment statistics and recent-course dashboards
- S3-compatible object storage
- Bot protection and upload rate limiting with Arcjet

## Tech Stack

- [Next.js 16](https://nextjs.org/) and React 19
- TypeScript
- Tailwind CSS 4 and shadcn/ui
- Prisma 7 and PostgreSQL
- Better Auth
- Stripe
- AWS S3-compatible storage
- Resend
- Arcjet
- Recharts and TipTap

## Prerequisites

- Node.js 20.9 or newer
- pnpm 12
- A PostgreSQL database
- A GitHub OAuth application
- A Resend account and API key
- An S3-compatible storage service
- A Stripe account
- An Arcjet account

## Environment Variables

Create a `.env` file in the repository root:

```dotenv
# Application and database
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE"
BETTER_AUTH_SECRET="generate-a-long-random-secret"
BETTER_AUTH_URL="http://localhost:3000"

# GitHub OAuth
GITHUB_CLIENT_ID=""
GITHUB_CLIENT_SECRET=""

# Email
RESEND_API_KEY=""

# Arcjet
ARCJET_KEY=""

# S3-compatible storage
AWS_ACCESS_KEY_ID=""
AWS_SECRET_ACCESS_KEY=""
AWS_REGION="auto"
AWS_ENDPOINT_URL_S3="https://example.r2.cloudflarestorage.com"
NEXT_PUBLIC_S3_BUCKET_NAME_IMAGES="kodexo"
NEXT_PUBLIC_AWS_URL_S3="https://example-public-storage-url"

# Stripe
STRIPE_SECRET_KEY=""
STRIPE_WEBHOOK_SECRET=""
```

Generate `BETTER_AUTH_SECRET` with a cryptographically secure value, for example:

```bash
openssl rand -base64 32
```

For GitHub OAuth, configure the callback URL in the GitHub application as:

```text
http://localhost:3000/api/auth/callback/github
```

Use the deployed origin and `/api/auth/callback/github` path for production.

For S3-compatible storage, configure the bucket for public reads when using `NEXT_PUBLIC_AWS_URL_S3` to serve course and lesson media. The upload API also requires server-side credentials that can write to the configured bucket.

## Local Setup

```bash
# Install dependencies
pnpm install

# Apply database migrations
pnpm exec prisma migrate deploy

# Start the development server
pnpm dev
```

Open `http://localhost:3000`.

During development, Prisma generates the client during `pnpm install` through the `postinstall` script.

## Stripe Webhooks

The checkout webhook is served from:

```text
POST /api/webhook/stripe
```

For local testing, use the Stripe CLI:

```bash
stripe listen --forward-to localhost:3000/api/webhook/stripe
```

Set `STRIPE_WEBHOOK_SECRET` to the signing secret printed by the CLI. In production, register the deployed webhook URL in Stripe and use the production signing secret.

## Available Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the Next.js development server |
| `pnpm build` | Create a production build |
| `pnpm start` | Start the production server |
| `pnpm lint` | Run ESLint |
| `pnpm exec prisma generate` | Generate the Prisma client |
| `pnpm exec prisma migrate dev` | Create and apply a development migration |
| `pnpm exec prisma migrate deploy` | Apply migrations in a deployment environment |
| `pnpm exec prisma studio` | Open Prisma Studio |

## Project Structure

```text
app/
  (auth)/              Sign-in and verification-request pages
  (public)/            Public catalog and course pages
  admin/               Course and enrollment administration
  api/auth/            Better Auth routes
  api/s3/              Presigned upload and deletion endpoints
  api/webhook/stripe/  Stripe checkout webhook
  dashboard/           Student dashboard and course player
  payment/             Checkout success and cancellation pages
components/
  rich-text-editor/    Course description editor and renderer
  sidebar/             Admin and dashboard navigation
  ui/                  Shared shadcn/ui components
data/
  admin/               Admin data access
  course/              Public course data access
  user/                Student data access
lib/                   Auth, database, S3, Stripe, email, and env configuration
prisma/
  schema.prisma        Application database schema
  migrations/          Database migrations
```

## Database

The Prisma schema includes users, sessions, accounts, verification records, courses, chapters, lessons, enrollments, and lesson progress. The data source is PostgreSQL.

To change the schema:

```bash
pnpm exec prisma migrate dev --name describe_your_change
pnpm exec prisma generate
```

For production, use `prisma migrate deploy` during deployment instead of interactive development migrations.

## Production Deployment

Before deploying:

1. Provision a PostgreSQL database and set `DATABASE_URL`.
2. Configure all server and public environment variables.
3. Set `BETTER_AUTH_URL` to the deployed HTTPS origin.
4. Add the production GitHub OAuth callback.
5. Configure the public S3 bucket URL and upload permissions.
6. Register `/api/webhook/stripe` in Stripe.
7. Apply migrations with `pnpm exec prisma migrate deploy`.
8. Run `pnpm build` and deploy the Next.js application.

The application should be deployed to a platform that supports Next.js server rendering and server route handlers. Keep secrets server-side and expose only values prefixed with `NEXT_PUBLIC_`.
