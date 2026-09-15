import { defineEnvVars } from "@sveltejs/kit/env";

export const variables = defineEnvVars({
	DATABASE_PATH: { static: true },
	NODE_ENV: { static: true },
});
