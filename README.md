# MentorLagbe Client

MentorLagbe tutoring platform client.

Most pages use static demo content. Google and email/password sign-in/sign-up are
wired through BetterAuth and MongoDB; payments remain a demo.

Configure Better Auth, MongoDB, and Google OAuth environment variables in
`.env`. Create a Google OAuth client and add
`http://localhost:3000/api/auth/callback/google` as an authorized redirect URI.
Generate a private `BETTER_AUTH_SECRET` (for example, with
`openssl rand -base64 32`) and provide a reachable MongoDB URI. Do not commit
`.env` or share OAuth credentials.

Optional signup profile photo uploads use ImgBB. Add the private
`IMGBB_API_KEY` to `.env`; do not expose it with a `NEXT_PUBLIC_` prefix.
Better Auth stores its session token in an HttpOnly cookie named
`custom_session_token`. This is the Better Auth session token cookie; the JWT
plugin remains enabled separately.

Run the local preview with `npm run dev`.
