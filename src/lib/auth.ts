import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins"
import { admin } from "better-auth/plugins"
// Cache the client on globalThis so HMR / repeated module evaluation in the
// same serverless instance does not create a new connection pool per import.
// The short serverSelectionTimeoutMS fails fast on a cold/unreachable cluster
// (instead of hanging until the platform kills the function), letting callers
// such as dashboard-auth retry once on a now-warm connection.
const globalForMongo = globalThis as typeof globalThis & {
  __mentorLagbeMongoClient?: MongoClient;
};

const client =
  globalForMongo.__mentorLagbeMongoClient ??
  new MongoClient(process.env.MONGODB_DATABASE_URI as string, {
    maxPoolSize: 5,
    serverSelectionTimeoutMS: 5_000,
    connectTimeoutMS: 5_000,
  });

globalForMongo.__mentorLagbeMongoClient = client;
const db = client.db('Mentor_Lagbe');

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  advanced: {
    cookies: {
      session_data: {
        name: "session_jwt",
        attributes: {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
          path: "/",
        },
      },
    },
  },
  session: {
    cookieCache: {
      enabled: true,
      strategy: "jwt",
      maxAge: 5 *24 * 60*60,
    },
  },
  emailAndPassword:{
    enabled: true,
  },
  database: mongodbAdapter(db, {
    client,
  }),
  socialProviders: {
        google: { 
            clientId: process.env.GOOGLE_CLIENT_ID as string, 
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string, 
        }, 
    },
     user: {
        additionalFields: {
            userRole: {
                type: ["student", "tutor"],
                input: true,
                defaultValue: "student",
            },
            phone: {
                type: "string",
                required: false,
                input: true,
            },
            bio: {
                type: "string",
                required: false,
                input: true,
            },
            plan: {
                type: ["free", "pro"],
                required: false,
                input: false,
                defaultValue: "free",
            },
        },
    },
     plugins: [
        jwt({
          sessionCookieCache: true,
          jwks: { keyPairConfig: { alg: "RS256" } },
          jwt: {
            issuer: (process.env.BETTER_AUTH_URL ?? "http://localhost:3000").replace(/\/+$/, ""),
            audience: "mentorlagbe-api",
            expirationTime: "15m",
            definePayload: ({ user }) => ({
              sub: user.id,
              email: user.email,
              name: user.name,
              role: user.role === "admin" ? "admin" : user.userRole,
              userRole: user.userRole,
              plan: user.plan,
            }),
          },
        }),
        admin(),
    ],
});