import { Router } from "express";

const router = Router();

router.get("/list", (_, res) => {
	res.json([
		{ id: 1, name: "John Doe" },
		{ id: 2, name: "Jane Doe" },
	]);
});

router.post("/create", (req, res) => {
	const { name } = req.body;
	res.status(201).json({ id: Math.floor(Math.random() * 1000), name });
});

export default router;
