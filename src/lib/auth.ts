import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins"
import { admin } from "better-auth/plugins"
const client = new MongoClient(process.env.MONGODB_DATABASE_URI as string);
const db = client.db('Mentor_Lagbe');

export const auth = betterAuth({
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
            role: {
                type: ["student", "tutor", "admin"],
                input: true,
                defaultValue: "student",
            },
        },
    },
     plugins: [
        jwt(),
        admin() 
    ]
});