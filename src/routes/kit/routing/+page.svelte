<script lang="ts">
import CodeBlock from "#lib/components/code-block.svelte";
import pageSource from "./+page.svelte?raw";

const routes = [
	["src/routes/+page.svelte", "Etusivu"],
	["src/routes/svelte/state/+page.svelte", "Sisäkkäinen reitti"],
	["src/routes/[slug]/+page.svelte", "Dynaaminen parametri"],
	["src/routes/(app)/+layout.svelte", "Reittiryhmän layout"],
];
</script>

<div class="grid gap-3">
        {#each routes as [path, description]}
            <div class="rounded-lg border bg-card p-4"><code class="text-sm">{path}</code><p class="mt-1 text-muted-foreground">{description}</p></div>
        {/each}
    </div>
    <p class="rounded-lg bg-muted p-4 text-sm">Pelkkään komponenttikirjastoon perustuvasta React-sovelluksesta poiketen SvelteKitin konventiot yhdistävät reitityksen, layoutit, palvelinrenderöinnin ja navigoinnin ilman erillistä reititinkonfiguraatiota.</p>
<CodeBlock code={pageSource} language="svelte" />
