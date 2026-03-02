import { expo } from "@better-auth/expo";
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";
import { config } from "@/configs";

const client = new MongoClient(config.DB_URL);
const db = client.db(config.DB_NAME);

export const auth = betterAuth({
	appName: "Authentication",
	baseURL: "http://localhost:3000",
	database: mongodbAdapter(db),
	emailAndPassword: { enabled: true },
	socialProviders: {
		google: {
			clientId: config.GOOGLE_CLIENT_ID,
			clientSecret: config.GOOGLE_CLIENT_SECRET,
			redirectURI: config.GOOGLE_REDIRECT_URI,
		},
	},
	session: {
		cookieCache: {
			enabled: true,
			maxAge: 10 * 60,
		},
		expiresIn: 60 * 60 * 24 * 7,
		updateAge: 60 * 60 * 24,
		freshAge: 60 * 60 * 2,
	},
	advanced: {
		useSecureCookies: true,
		crossSubDomainCookies: {
			enabled: true,
			// domain: COOKIE_DOMAIN,
		},
	},
	trustedOrigins: ["exp://", "com.auth.app://"],
	plugins: [
		expo(),
		jwt({
			jwt: {
				expirationTime: "7d",
				issuer: "Authentication Backend",
				audience: "Authentication Backend Users",
				definePayload: async ({ user, session }) => {
					return {
						id: user.id,
						email: user.email,
						sessionId: session.id,
						role: user.role,
					};
				},
			},
		}),
	],
});
