import path from "node:path";
import { toNodeHandler } from "better-auth/node";
import compression from "compression";
import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import { corsConfigs } from "@/configs";
import { auth } from "@/lib/auth";
import { app } from "@/lib/initiateServer";
import errorHandler, { notFound } from "@/middlewares/errorHandler.middleware";
import coreRoutes from "@/routes/core.route";

// enable cors
app.use(cors(corsConfigs));
app.options(/.*/, cors(corsConfigs));

// parse cookies
app.use(cookieParser());

// body parser
app.use(express.urlencoded({ extended: true, limit: "100mb" }));
app.use(express.json({ limit: "100mb" }));
app.use(express.static(path.join(__dirname, "public")));

// trust proxy
app.set("trust proxy", true);

// gzip compression
app.use(compression());

// routes
app.use("/", coreRoutes);
app.all("/api/auth/{*any}", toNodeHandler(auth));

// global error handler
app.use(notFound);
app.use(errorHandler);

export default app;
