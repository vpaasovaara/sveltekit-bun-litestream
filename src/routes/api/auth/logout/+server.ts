import { json } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";
import {
	clearSessionCookie,
	deleteSession,
	getSessionCookie,
} from "#lib/server/auth.js";

export const POST: RequestHandler = async ({ cookies }) => {
	await deleteSession(getSessionCookie(cookies));
	clearSessionCookie(cookies);
	return json({ success: true });
};
