import { betterAuth } from "better-auth";
import { db, mongo_client } from "#lib/mongo.server.ts";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { sveltekitCookies } from "better-auth/svelte-kit";
import { getRequestEvent } from "$app/server";

export const auth = betterAuth({
    baseURL: {
        allowedHosts: [
            "developing-the-interactive-web-home-sigma.vercel.app",
            "www.developing-the-interactive-web-home-sigma.vercel.app",
            "*.vercel.app",
        ],
        protocol: "https",
        fallback: "https://developing-the-interactive-web-home-sigma.vercel.app"
    },
    
    database: mongodbAdapter(db, {
        client: mongo_client,
    }),

    advanced: {
        database: {
            joins: true,
            validateSchema: false,
        },
    },

    plugins: [sveltekitCookies(getRequestEvent)],

    emailAndPassword: {
        enabled: true,
    }
});