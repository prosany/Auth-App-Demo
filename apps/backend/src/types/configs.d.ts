export interface Config {
	NODE_ENV: string;
	PORT: number | string;
	GOOGLE_CLIENT_ID: string;
	GOOGLE_CLIENT_SECRET: string;
	GOOGLE_REDIRECT_URI: string;
	DB_URL: string;
	DB_NAME: string;
	BETTER_AUTH_SECRET: string;
}
