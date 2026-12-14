# MentorLagbe 

<div align="center">

**A modern tutoring marketplace for students and tutors**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149ECA?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb)](https://www.mongodb.com/)
[![Stripe](https://img.shields.io/badge/Stripe-Checkout-635BFF?logo=stripe)](https://stripe.com/)

</div>

## Live Demo

**Live Client:** [https://mentor-lagbe-client-three.vercel.app/](https://mentor-lagbe-client-three.vercel.app/)

## Overview

MentorLagbe is a full-stack tuition marketplace that connects students with tutors. This repository is the Next.js frontend and authentication layer. It provides public tuition discovery, role-based dashboards, Better Auth authentication, secure ImgBB image uploads, Stripe Checkout, and integration with the Express API.

## Features

- Email/password and Google authentication
- Role-based access for students, tutors, and admins
- Public tuition search, filtering, and pagination
- Tuition details and student application workflows
- Student bookmarks with free-plan limits
- Tutor listing creation, editing, status control, and deletion
- Tutor applicant management
- Admin dashboard for users, tuitions, applications, and transactions
- Student and tutor Pro subscriptions through Stripe Checkout
- Responsive UI with Tailwind CSS, Base UI, Framer Motion, and Recharts

## Tech Stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 16 App Router |
| UI | React 19, Tailwind CSS 4 |
| Language | TypeScript |
| Authentication | Better Auth |
| Database | MongoDB |
| Payments | Stripe Checkout |
| Image Uploads | ImgBB API |
| Charts | Recharts |
| Forms | React Hook Form + Zod |
| Notifications | Sonner |

## Project Structure

```text
src/
├── app/
│   ├── (auth)/                 # Sign-in and sign-up pages
│   ├── (public)/               # Public marketing and tuition pages
│   ├── api/                    # Auth, upload, Stripe, and payment routes
│   └── dashboard/              # Student, tutor, and admin dashboards
├── components/
│   ├── auth/                   # Authentication components
│   ├── dashboard/              # Dashboard widgets and tables
│   ├── home/                   # Home page sections
│   ├── layout/                 # Layout components
│   ├── shared/                 # Shared UI components
│   ├── tuition/                # Tuition browsing components
│   └── ui/                     # Reusable UI primitives
├── lib/                        # Auth, API, Stripe, and dashboard helpers
├── providers/                  # Theme provider
└── types/                      # Shared TypeScript types
```

## Getting Started

### Prerequisites

- Node.js 20 or later
- MongoDB or MongoDB Atlas
- Running [MentorLagbe Server](../MentorLagbe_Server/README.md)
- Google OAuth credentials
- ImgBB API key
- Stripe account

### Installation

```bash
cd mentor_lagbe_client
npm install
```

Create a `.env` file in this directory:

```env
MONGODB_DATABASE_URI=mongodb://localhost:27017
BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_SECRET=replace-with-a-long-random-secret

GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

NEXT_PUBLIC_API_BASE_URL=http://localhost:5000
IMGBB_API_KEY=your-imgbb-api-key
STRIPE_SECRET_KEY=sk_test_your_stripe_key
```

Generate a secure Better Auth secret with:

```bash
openssl rand -base64 32
```

In Google Cloud Console, create an OAuth 2.0 client and add:

```text
http://localhost:3000/api/auth/callback/google
```

### Stripe Configuration

The checkout route currently uses recurring Stripe Price IDs in `src/app/api/checkout_sessions/route.ts`. Replace those price IDs with your own Stripe Price IDs for the Student Pro and Tutor Pro plans.

The client:

1. Creates a signed-in Stripe Checkout session.
2. Redirects the user to Stripe.
3. Verifies the completed session after return.
4. Sends the payment record to the Express API with a Better Auth JWT.

## Run the Application

Start the Express server first:

```bash
cd MentorLagbe_Server
npm install
npm run dev
```

Then start this client:

```bash
cd mentor_lagbe_client
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build and run type checking |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Run a focused TypeScript check |

## Authentication and Authorization

- Better Auth stores authentication data in the `Mentor_Lagbe.user` collection.
- `role === "admin"` identifies an admin account.
- `userRole === "student"` or `"tutor"` identifies the customer-facing role.
- `plan === "free"` or `"pro"` controls paid plan benefits.
- Protected API requests use a short-lived Better Auth JWT with an `Authorization: Bearer <token>` header.

Do not collapse `role`, `userRole`, and `plan`; they represent separate account properties.

## Security Notes

- Never commit `.env` files or expose secret keys to the browser.
- Keep `STRIPE_SECRET_KEY` and `IMGBB_API_KEY` server-only.
- Only variables prefixed with `NEXT_PUBLIC_` are available in browser code.
- MongoDB, Google OAuth, Stripe, and ImgBB credentials should be rotated if exposed.

## Deployment

When deploying, set all environment variables in the hosting provider. Update these values to match production domains:

```text
BETTER_AUTH_URL=https://your-client-domain
NEXT_PUBLIC_API_BASE_URL=https://your-api-domain
GOOGLE redirect URI=https://your-client-domain/api/auth/callback/google
```

The Express API must use the same MongoDB database and allow the deployed client origin.
