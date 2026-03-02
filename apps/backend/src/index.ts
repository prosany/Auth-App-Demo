import "@/app";
import { config } from "@/configs";
import logger from "@/configs/loggerConfig";
import Database from "@/lib/initiateDatabase";
import { server } from "@/lib/initiateServer";

const db = new Database({
	dbURI: config.DB_URL,
	dbName: config.DB_NAME,
});

const serverInstance = server.listen(config.PORT, async () => {
	await db.connect();
	logger.info(`Server running on port ${config.PORT}`);
	logger.info(`Swagger Docs: http://localhost:${config.PORT}/api-docs`);
});

process.on("SIGINT", () => {
	serverInstance.close(async () => {
		logger.warn("SIGINT | Process terminated");
		process.exit(0);
	});
});

process.on("SIGTERM", () => {
	serverInstance.close(async () => {
		logger.warn("SIGTERM | Process terminated");
		process.exit(0);
	});
});
