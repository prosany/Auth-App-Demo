import fs from "node:fs";
import path from "node:path";
import swaggerJsdoc from "swagger-jsdoc";

const packageJsonPath = path.resolve(__dirname, "../../package.json");
const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf-8"));
const version = packageJson.version;

const options: swaggerJsdoc.Options = {
	definition: {
		openapi: "3.2.0",
		info: {
			title: "Authentication API",
			version: version,
			description: "A simple API example using swagger-jsdoc",
		},
		servers: [
			{
				url: "http://localhost:6001",
				description: "Development server",
			},
			{
				url: "https://api.example.com",
				description: "Production server",
			},
		],
		tags: [
			{
				name: "General",
				description: "General endpoints for the API",
			},
			{
				name: "Users",
				description: "Endpoints related to user management",
			},
		],
		components: {
			securitySchemes: {
				bearerAuth: {
					type: "http",
					scheme: "bearer",
					bearerFormat: "JWT",
					description:
						"JWT Authorization header using the Bearer scheme. Example: 'Authorization: Bearer {token}'",
				},
			},
		},
	},
	apis: ["src/docs/*.docs.ts"],
};

export const swaggerSpec = swaggerJsdoc(options);
