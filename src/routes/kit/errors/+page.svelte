<script lang="ts">
import CodeBlock from "#lib/components/code-block.svelte";
import { Button } from "#lib/components/ui/button/index.js";
import { error } from "@sveltejs/kit";
import pageSource from "./+page.svelte?raw";
let showExpectedError = $state(false);
</script>

<section class="rounded-lg border bg-card p-5">
        <Button onclick={() => { showExpectedError = true; error(404, "Tämä on odotettu virhe"); }}>Laukaise 404-virhe</Button>
        {#if showExpectedError}<p class="mt-4 text-sm text-muted-foreground">Reitin virheraja käsittelee virheen.</p>{/if}
    </section>
<CodeBlock code={pageSource} language="svelte" />
