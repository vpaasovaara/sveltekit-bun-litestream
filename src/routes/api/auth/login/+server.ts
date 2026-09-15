import { json } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";
import { loginUser, setSessionCookie } from "#lib/server/auth.js";

export const POST: RequestHandler = async ({ request, cookies }) => {
	const body = await request.json();
	const email = typeof body.email === "string" ? body.email : "";
	const password = typeof body.password === "string" ? body.password : "";

	if (!email || !password) {
		return json({ error: "Anna sähköpostiosoite ja salasana." }, { status: 400 });
	}

	const result = await loginUser(email, password);
	if ("error" in result) return json(result, { status: 401 });

	setSessionCookie(cookies, result.sessionId);
	return json({ user: result.user });
};
