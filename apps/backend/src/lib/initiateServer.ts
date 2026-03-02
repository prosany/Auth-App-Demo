import { createServer } from "node:http";
import express, { type Express } from "express";

export const app: Express = express();
export const server = createServer(app);
