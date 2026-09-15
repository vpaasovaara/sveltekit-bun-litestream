<script lang="ts">
import CodeBlock from "#lib/components/code-block.svelte";
import { Button } from "#lib/components/ui/button/index.js";
import { goto } from "$app/navigation";
import pageSource from "./+page.svelte?raw";
let message = $state("Navigointia ei ole vielä tehty");

async function navigate() {
	message = "Navigoidaan SvelteKitillä...";
	await goto("/svelte/state");
}
</script>

<section class="grid gap-4 rounded-lg border bg-card p-5">
        <a class="text-blue-600 underline" href="/svelte/template">Tavallinen linkki template-esimerkkiin</a>
        <Button class="w-fit" onclick={navigate}>Navigoi ohjelmallisesti</Button>
        <p class="text-sm text-muted-foreground">{message}</p>
    </section>
<CodeBlock code={pageSource} language="svelte" />
