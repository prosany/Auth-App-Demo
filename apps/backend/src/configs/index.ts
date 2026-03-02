import env from "dotenv";
import z from "zod";

env.config();

export const zodConfig = z.object({
	NODE_ENV: z.string().default("development"),
	PORT: z.union([z.string(), z.number()]).default(6001),
	GOOGLE_CLIENT_ID: z.string(),
	GOOGLE_CLIENT_SECRET: z.string(),
	GOOGLE_REDIRECT_URI: z.string(),
	DB_URL: z.string(),
	DB_NAME: z.string(),
	BETTER_AUTH_SECRET: z.string(),
});

export const config = zodConfig.parse({
	NODE_ENV: process.env.NODE_ENV,
	PORT: process.env.PORT,
	GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
	GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
	GOOGLE_REDIRECT_URI: process.env.GOOGLE_REDIRECT_URI,
	DB_URL: process.env.DB_URL,
	DB_NAME: process.env.DB_NAME,
	BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET,
});

export const corsConfigs = {
	origin: ["*", "exp://", "com.auth.app://", "http://localhost:6001"],
	methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
	allowedHeaders: ["Content-Type", "Authorization"],
	credentials: true,
};
