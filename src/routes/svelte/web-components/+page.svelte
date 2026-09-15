<script lang="ts">
import CodeBlock from "#lib/components/code-block.svelte";
import pageSource from "./+page.svelte?raw";
</script>

<section class="rounded-lg border bg-card p-5">
        <h2 class="font-semibold">Tärkeä rajapinta</h2>
        <p class="mt-3 text-muted-foreground">
            Mukautettu elementti tarjoaa attribuutit, propertyt ja
            DOM-tapahtumat. Siksi sitä voi käyttää Reactissa, Sveltessä,
            tavallisessa HTML:ssä tai toisessa viitekehyksessä.
        </p>
    </section>
<CodeBlock code={pageSource} language="svelte" />
