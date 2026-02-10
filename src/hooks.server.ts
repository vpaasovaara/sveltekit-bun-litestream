import { building } from "$app/environment";
import type { ServerInit } from "@sveltejs/kit";

export const init: ServerInit = async () => {
    if (!building) {
        await import("$lib/server/migrate");
    }
};
