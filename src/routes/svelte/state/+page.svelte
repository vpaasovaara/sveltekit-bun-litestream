<script lang="ts">
import CodeBlock from "#lib/components/code-block.svelte";
import FormField from "#lib/components/form-field.svelte";
import { Button } from "#lib/components/ui/button/index.js";
import pageSource from "./+page.svelte?raw";

let count = $state(0);
let price = $state(12);
let quantity = $state(2);
let total = $derived(price * quantity);
let doubled = $derived(count * 2);
</script>

<svelte:head><title>Reaktiivisuus ja runet</title></svelte:head>

<div class="grid gap-4 md:grid-cols-2">
        <section class="rounded-lg border bg-card p-5">
            <h2 class="font-semibold">Paikallinen tila</h2>
            <p class="my-4 text-5xl font-bold">{count}</p>
            <div class="flex gap-2">
                <Button onclick={() => count--}>-1</Button>
                <Button onclick={() => count++}>+1</Button>
            </div>
            <p class="mt-4 text-sm text-muted-foreground">
                Derived value: {doubled}
            </p>
        </section>

        <section class="rounded-lg border bg-card p-5">
            <h2 class="font-semibold">Johdettu tila</h2>
            <div class="mt-4 grid gap-3">
                <FormField label="Hinta" type="number" bind:value={price} />
                <FormField label="Määrä" type="number" bind:value={quantity} />
                <p class="border-t pt-3 font-semibold">Yhteensä: €{total}</p>
            </div>
        </section>
</div>
<CodeBlock code={pageSource} language="svelte" />
