import express from "express";
import { error } from "node:console";

const app = express();
const PORT = 8000;

app.use(express.json());

const DIARY = {};
const EMAILS = new Set();

/* -------------------------------------------------------------------------- */
/*                   Creating routes for signup login and me                  */
/* -------------------------------------------------------------------------- */

app.post("/signup", (req, res) => {
	const { name, email, password } = req.body;

	if (EMAILS.has(email)) {
		return res.status(400).json({ mesaage: "Email already exists" });
	}

	const token = `${Date.now()}`;

	DIARY[token] = { name, email, password };
	EMAILS.add(email);

	return res.json({ status: "success", token });
});

app.post("/me", (req, res) => {
	const { token } = req.body;

	if (!token) {
		return res.status(400).json({ error: "Missing token" });
	}

	if (!(token in DIARY)) {
		return res.status(400).json({ error: "Invalid token" });
	}

	const entry = DIARY[token];

	return res.json({ data: entry });
});

app.post("/private-data", (req, res) => {
	const { token } = req.body;

	if (!token) {
		return res.status(400).json({ error: "Missing token" });
	}

	if (!(token in DIARY)) {
		return res.status(400).json({ error: "Invalid token" });
	}

	const entry = DIARY[token];
	return res.json({ data: { privateData: "Access Granted" } });
});

app.listen(PORT, () => {
	console.log(`Server started on PORT ${PORT}`);
});
