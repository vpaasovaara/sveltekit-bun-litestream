import { json } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";
import { registerUser } from "#lib/server/auth.js";

export const POST: RequestHandler = async ({ request }) => {
	const body = await request.json();
	const name = typeof body.name === "string" ? body.name : "";
	const email = typeof body.email === "string" ? body.email : "";
	const password = typeof body.password === "string" ? body.password : "";

	if (name.trim().length < 2 || !email.includes("@") || password.length < 8) {
		return json(
			{ error: "Anna nimi, kelvollinen sähköpostiosoite ja vähintään 8 merkin salasana." },
			{ status: 400 },
		);
	}

	const result = await registerUser(name, email, password);
	if ("error" in result) return json(result, { status: 409 });

	return json({ user: result.user }, { status: 201 });
};
