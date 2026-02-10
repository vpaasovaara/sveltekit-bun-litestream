import { command, form, query } from "$app/server";
import { db } from "$lib/server/db";
import { movies } from "$lib/server/schema";
import { error } from "@sveltejs/kit";
import { eq } from "drizzle-orm";
import * as v from "valibot";

export const getmoviesRemote = query(async () => {
    try {
        const result = await db.select().from(movies);

        return result;
    } catch (e) {
        console.error("Elokuvien hakeminen epäonnistui: ", e);
        error(500, "Elokuvien hakeminen epäonnistui");
    }
});

export const addmovieRemote = form(
    v.object({ title: v.string(), releaseYear: v.number() }),
    async ({ title, releaseYear }) => {
        try {
            await db.insert(movies).values({ title, releaseYear });

            return { success: true, message: "Elokuva lisätty onnistuneesti" };
        } catch (e) {
            console.error("Elokuvan lisäys epäonnistui: ", e);
            return { success: false, message: "Elokuvan lisäys epäonnistui" };
        }
    },
);

export const deleteMovieRemote = command(
    v.object({ id: v.string() }),
    async ({ id }) => {
        try {
            await db.delete(movies).where(eq(movies.id, id));

            return { success: true, message: "Elokuva poistettu onnistuneesti" };
        } catch (e) {
            console.error("Elokuvan poistaminen epäonnistui: ", e);
            return { success: false, message: "Elokuvan poistaminen epäonnistui" };
        }
    },
);
