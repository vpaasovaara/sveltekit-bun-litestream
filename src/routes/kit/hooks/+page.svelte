<script lang="ts">
import CodeBlock from "#lib/components/code-block.svelte";
import pageSource from "./+page.svelte?raw";
</script>

<section class="rounded-lg border bg-card p-5">
        <h2 class="font-semibold">Yleisiä käyttötapoja</h2>
        <ul class="mt-3 list-disc space-y-2 pl-5 text-muted-foreground"><li>Autentikoi pyyntö ja täytä <code>event.locals</code>.</li><li>Lisää pyyntöjen lokitus tai jäljitys.</li><li>Muokkaa pyyntöjä <code>handleFetch</code>-hookilla.</li><li>Yhdistä useita käsittelijöitä <code>sequence</code>-funktion avulla.</li></ul>
    </section>
<CodeBlock code={pageSource} language="svelte" />
