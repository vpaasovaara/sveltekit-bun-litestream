import type { ServerInit } from "@sveltejs/kit/hooks";
import { building } from "$app/env";
import { runMigrations } from "#lib/server/migrate.js";

export const init: ServerInit = async () => {
	if (!building) {
		runMigrations();
	}
};
