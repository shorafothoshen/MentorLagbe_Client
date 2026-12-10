# MentorLagbe Client

MentorLagbe tutoring platform client.

Most pages use static demo content. Google and email/password sign-in/sign-up are
wired through BetterAuth and MongoDB; payments remain a demo.

To enable Google OAuth locally, add the variables from `.env.example` to `.env`.
Create a Google OAuth client and add
`http://localhost:3000/api/auth/callback/google` as an authorized redirect URI.
Generate a private `BETTER_AUTH_SECRET` (for example, with
`openssl rand -base64 32`) and provide a reachable MongoDB URI. Do not commit
`.env` or share OAuth credentials.

Run the local preview with `npm run dev`.
