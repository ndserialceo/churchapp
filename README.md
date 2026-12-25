# Church Management SaaS Platform

A complete, multi-tenant Church Management System (ChMS) for Nigerian churches, deployable on Vercel with automatic subdomain provisioning.

## Installation

1. Install dependencies: `npm install`
2. Set up database: `npx prisma db push`
3. Start development: `npm run dev`

## Environment Variables

Create `.env.local` file:

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/chms?schema=public"
NEXTAUTH_URL="http://localhost:3000"
NEXT_PUBLIC_SUPABASE_URL=""
NEXT_PUBLIC_SUPABASE_ANON_KEY=""
STRIPE_PUBLISHABLE_KEY=""
WEBHOOK_SECRET="your-webhook-secret"
```

## Development

- Run tests: `npm test`
- Lint: `npm run lint`
- Build: `npm run build`

## Deployment

Deploy to Vercel:

1. `vercel --prod`
2. Configure wildcard domain in Vercel dashboard
3. Set up DNS records as per documentation

## License

This project is licensed under the MIT License.