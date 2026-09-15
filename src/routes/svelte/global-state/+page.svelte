<script lang="ts">
import CodeBlock from "#lib/components/code-block.svelte";
import { Button } from "#lib/components/ui/button/index.js";
import { goto } from "$app/navigation";
import { userState } from "#lib/state/user.svelte.js";
import pageSource from "./+page.svelte?raw";

async function signOut() {
    await userState.signOut();
    await goto("/login");
}
</script>

<section class="rounded-lg border bg-card p-5">
    <h2 class="font-semibold">Singleton-käyttäjätila</h2>
    {#if userState.user}
        <p class="mt-3">Kirjautunut käyttäjä: <strong>{userState.user.name}</strong></p>
        <p class="mt-1 text-sm text-muted-foreground">
            Sähköposti: {userState.user.email} · Rooli: {userState.user.role}
        </p>
        <p class="mt-1 text-sm text-muted-foreground">
            Nimikirjaimet johdetusta tilasta: {userState.initials}
        </p>
        <Button class="mt-4" variant="outline" onclick={signOut}>Kirjaudu ulos</Button>
    {:else}
        <p class="mt-3 text-muted-foreground">
            Käyttäjätilaa ei ole alustettu. Kirjaudu sisään nähdäksesi singleton-tilan.
        </p>
        <div class="mt-4 flex gap-2">
            <Button href="/login">Kirjaudu sisään</Button>
            <Button href="/register" variant="outline">Rekisteröidy</Button>
        </div>
    {/if}
</section>
<CodeBlock code={pageSource} language="svelte" />
