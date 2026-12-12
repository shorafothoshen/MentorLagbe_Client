# MentorLagbe Client

MentorLagbe tutoring platform client.

Email/password and Google sign-in use Better Auth with MongoDB. Tuition browse,
details, applications, tutor listing management, and admin moderation use the
Express API. Student bookmarks and Stripe Pro subscriptions are also connected.

Set `NEXT_PUBLIC_API_BASE_URL` in the local `.env` to the Express API origin
(for local development, `http://localhost:5000`). Set `BETTER_AUTH_URL` to the
Next.js app origin (for local development, `http://localhost:3000`); use the
same value in the server `.env` so the Express API can retrieve Better Auth's
signing keys. Configure MongoDB and Google OAuth environment variables too.
Create a Google OAuth client and add
`http://localhost:3000/api/auth/callback/google` as an authorized redirect URI.
Generate a private `BETTER_AUTH_SECRET` (for example, with
`openssl rand -base64 32`) and provide a reachable MongoDB URI. Do not commit
`.env` or share OAuth credentials.

Profile and tuition-banner image uploads use ImgBB. Add the private
`IMGBB_API_KEY` to `.env`; do not expose it with a `NEXT_PUBLIC_` prefix. The
client retrieves a 15-minute JWT from Better Auth and sends it as a bearer
token to protected API routes. Add Stripe's private `STRIPE_SECRET_KEY`,
`STRIPE_STUDENT_PRO_PRICE_ID`, and `STRIPE_TUTOR_PRO_PRICE_ID` to the client
`.env`; use recurring monthly Stripe Price IDs for the $10 student and $15 tutor
plans. Add `STRIPE_WEBHOOK_SECRET` to the server `.env`, then configure Stripe
to send `checkout.session.completed` events to `/api/payments/webhook`.

Run the client with `npm run dev` and the API with `npm run dev` from
`MentorLagbe_Server`.
