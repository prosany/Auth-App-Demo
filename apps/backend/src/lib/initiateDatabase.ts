import mongoose, { type ConnectOptions } from "mongoose";
import logger from "@/configs/loggerConfig";

interface DatabaseConfig {
	dbURI: string;
	dbName: string;
	options?: ConnectOptions;
}

class Database {
	private dbURI: string;
	private dbName: string;
	private options: ConnectOptions;

	constructor({ dbURI, dbName, options = {} }: DatabaseConfig) {
		this.dbURI = dbURI;
		this.dbName = dbName;
		this.options = {
			...options,
		};
	}

	public async connect(): Promise<void> {
		try {
			await mongoose.connect(this.dbURI, {
				dbName: this.dbName,
				...this.options,
			});

			logger.info(`🔥 Connected to Database: ${this.dbName}`);
		} catch (error) {
			const message = error instanceof Error ? error.message : String(error);

			logger.error(`❌ Database connection error: ${message}`);
			process.exit(1);
		}
	}

	public async disconnect(): Promise<void> {
		try {
			await mongoose.disconnect();
			logger.info("🛑 Database disconnected");
		} catch (error) {
			const message = error instanceof Error ? error.message : String(error);

			logger.error(`❌ Database connection error: ${message}`);
			process.exit(1);
		}
	}
}

export default Database;
