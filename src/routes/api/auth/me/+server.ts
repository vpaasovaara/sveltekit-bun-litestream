import { json } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";
import { getSessionCookie, getUserFromSession } from "#lib/server/auth.js";

export const GET: RequestHandler = async ({ cookies }) => {
	return json({ user: await getUserFromSession(getSessionCookie(cookies)) });
};
