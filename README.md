# Bible Learning Partner

A mobile-friendly Bible teaching and learning web app prototype.

## Current status

This is the first frontend prototype. It includes:
- Teacher dashboard layout
- Lesson list and draft creation
- Responsive navigation
- Initial Supabase database schema outline

It does **not** yet include live authentication, database connection, AI question generation, learner invitations, group classroom, or deployment.

## Technology

- React 18
- Vite
- Lucide icons
- Supabase planned for authentication and database
- Cloudflare Pages planned for hosting

## Run locally on Linux

Install Node.js (LTS) and npm, then:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

To create a production build:

```bash
npm run build
```

The production files are created in `dist/`.

## GitHub

Create or open the private repository `bible-learning-partner`, then upload the contents of this folder to the repository root. Do not upload `node_modules`, `.env` files, passwords, API keys, or Supabase service-role keys.

## Bible text and content safeguards

The intended primary Bible source is the New World Translation of the Holy Scriptures — Study Edition. Do not bundle or redistribute copyrighted Bible text unless you have the necessary permission. Use official links or text supplied by the teacher within applicable permissions. AI-generated teaching content must be grounded in the selected/supplied text, include supporting references, distinguish explicit statements from interpretation, and remain unpublished until teacher approval.

## Security before real learners

The SQL in `supabase/schema.sql` is an initial schema outline, not a production-ready security configuration. Before connecting real users:
1. Configure Supabase authentication.
2. Enable Row Level Security on every table.
3. Add and test policies for teacher/learner data isolation.
4. Keep service-role keys server-side only.
5. Test invitation, access, and data deletion flows.
