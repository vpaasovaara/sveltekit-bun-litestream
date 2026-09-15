import { eq } from "drizzle-orm";
import { db } from "./db.js";
import { sessions, users } from "./schema.js";

const SESSION_COOKIE = "session";
const SESSION_DURATION = 1000 * 60 * 60 * 24 * 30;

export type PublicUser = {
	id: string;
	name: string;
	email: string;
	role: "user" | "admin";
};

function toPublicUser(user: typeof users.$inferSelect): PublicUser {
	return {
		id: user.id,
		name: user.name,
		email: user.email,
		role: user.role,
	};
}

export function normalizeEmail(email: string) {
	return email.trim().toLowerCase();
}

export async function registerUser(name: string, email: string, password: string) {
	const normalizedEmail = normalizeEmail(email);
	const existingUser = db
		.select({ id: users.id })
		.from(users)
		.where(eq(users.email, normalizedEmail))
		.get();

	if (existingUser) {
		return { error: "Sähköpostiosoite on jo käytössä." } as const;
	}

	const user = {
		name: name.trim(),
		email: normalizedEmail,
		passwordHash: await Bun.password.hash(password),
		role: "user" as const,
		createdAt: Date.now(),
	};

	const [createdUser] = await db.insert(users).values(user).returning();
	return { user: toPublicUser(createdUser) } as const;
}

export async function loginUser(email: string, password: string) {
	const user = db
		.select()
		.from(users)
		.where(eq(users.email, normalizeEmail(email)))
		.get();

	if (!user || !(await Bun.password.verify(password, user.passwordHash))) {
		return { error: "Virheellinen sähköpostiosoite tai salasana." } as const;
	}

	const sessionId = crypto.randomUUID();
	await db.insert(sessions).values({
		id: sessionId,
		userId: user.id,
		expiresAt: Date.now() + SESSION_DURATION,
	});

	return {
		sessionId,
		user: toPublicUser(user),
	} as const;
}

export async function getUserFromSession(sessionId: string | undefined) {
	if (!sessionId) return null;

	const session = db
		.select({
			sessionId: sessions.id,
			expiresAt: sessions.expiresAt,
			user: users,
		})
		.from(sessions)
		.innerJoin(users, eq(sessions.userId, users.id))
		.where(eq(sessions.id, sessionId))
		.get();

	if (!session) return null;
	if (session.expiresAt <= Date.now()) {
		await db.delete(sessions).where(eq(sessions.id, sessionId));
		return null;
	}

	return toPublicUser(session.user);
}

export async function deleteSession(sessionId: string | undefined) {
	if (sessionId) {
		await db.delete(sessions).where(eq(sessions.id, sessionId));
	}
}

export function setSessionCookie(cookies: import("@sveltejs/kit").Cookies, sessionId: string) {
	cookies.set(SESSION_COOKIE, sessionId, {
		httpOnly: true,
		sameSite: "lax",
		secure: process.env.NODE_ENV === "production",
		path: "/",
		maxAge: SESSION_DURATION / 1000,
	});
}

export function getSessionCookie(cookies: import("@sveltejs/kit").Cookies) {
	return cookies.get(SESSION_COOKIE);
}

export function clearSessionCookie(cookies: import("@sveltejs/kit").Cookies) {
	cookies.delete(SESSION_COOKIE, { path: "/" });
}
