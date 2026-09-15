<script lang="ts">
import CodeBlock from "#lib/components/code-block.svelte";
import pageSource from "./+page.svelte?raw";

let width = $state(0);
</script>

<svelte:head>
    <title>Erikoiselementit</title>
    <meta name="description" content="Esimerkki Svelten erikoiselementeistä" />
</svelte:head>

<svelte:window bind:innerWidth={width} />

<section class="rounded-lg border bg-card p-5">
        <h2 class="font-semibold">
            &lt;svelte:head&gt; and &lt;svelte:window&gt;
        </h2>
        <p class="mt-3">
            Nykyinen näkymän leveys on <strong>{width}px</strong>.
        </p>
        <p class="mt-2 text-sm text-muted-foreground">
            Muuta selainikkunan kokoa nähdäksesi sidonnan päivittyvän ilman
            erillistä resize-kuuntelijaa.
        </p>
    </section>
    <section class="rounded-lg border bg-card p-5">
        <h2 class="font-semibold">&lt;svelte:boundary&gt;</h2>
        <svelte:boundary>
            {#snippet failed(error)}
                <p class="mt-3 rounded bg-red-50 p-3 text-red-700">
                    Renderöintivirhe kaapattiin: {String(error)}
                </p>
            {/snippet}
            <p class="mt-3 rounded bg-muted p-3">
                Virherajoilla voi eristää renderöintivirheitä ja näyttää
                paikallisen varanäkymän.
            </p>
        </svelte:boundary>
    </section>
<CodeBlock code={pageSource} language="svelte" />
