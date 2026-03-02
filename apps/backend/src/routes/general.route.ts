import { type Request, Router } from "express";
import { auth } from "@/lib/auth";

const router = Router();

router.get("/", (_, res) => {
	res.send("Welcome to the Authentication API");
});

router.get("/health", (_, res) => {
	res.json({ status: "ok" });
});

router.get("/version", (_, res) => {
	res.json({ version: "1.0.0" });
});

router.get("/user", async (req, res) => {
	try {
		const authHeader = req.query.authorization;
		console.log("🌺 | authHeader:", authHeader);

		const session = await auth.api.getSession({
			headers: new Headers({
				Authorization: `Bearer ${authHeader}`,
			}),
		});

		if (!session) {
			return res.status(401).json({ user: null });
		}

		res.json({ user: session.user });
	} catch (err) {
		res.status(500).json({ error: "Failed to fetch user" });
	}
});

export default router;
