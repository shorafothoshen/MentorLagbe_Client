import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins"
import { admin } from "better-auth/plugins"
const client = new MongoClient(process.env.MONGODB_DATABASE_URI as string);
const db = client.db('Mentor_Lagbe');

export const auth = betterAuth({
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
      maxAge: 5 * 60,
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
        jwt({ sessionCookieCache: true }),
        admin() 
    ]
});