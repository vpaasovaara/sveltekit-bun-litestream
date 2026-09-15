<script lang="ts">
import CodeBlock from "#lib/components/code-block.svelte";
import { getmoviesRemote } from "../../remote/movies.remote";
import pageSource from "./+page.svelte?raw";
</script>

<section class="rounded-lg border bg-card p-5">
        <h2 class="font-semibold">Tietokantaesimerkki</h2>
        <p class="mt-2 text-sm text-muted-foreground">Tämä kysely suoritetaan palvelimella ja renderöidään tässä. Käytä etusivun elokuvaesimerkkiä tietueiden lisäämiseen ja poistamiseen.</p>
        <svelte:boundary>
            {#snippet pending()}<p class="mt-4 text-muted-foreground">Elokuvia ladataan...</p>{/snippet}
            {#snippet failed()}<p class="mt-4 text-red-600">Elokuvakysely epäonnistui.</p>{/snippet}
            {#each await getmoviesRemote() as movie (movie.id)}
                <div class="mt-3 flex justify-between rounded border p-3"><span>{movie.title}</span><span>{movie.releaseYear}</span></div>
            {:else}
                <p class="mt-4 text-muted-foreground">Elokuvia ei ole vielä.</p>
            {/each}
        </svelte:boundary>
    </section>
<CodeBlock code={pageSource} language="svelte" />
