<script lang="ts">
import CodeBlock from "#lib/components/code-block.svelte";
import { Button } from "#lib/components/ui/button/index.js";
import pageSource from "./+page.svelte?raw";

let showDetails = $state(true);
let selected = $state("Svelte");
const frameworks = ["Svelte", "React", "Vue"];
</script>

<section class="rounded-lg border bg-card p-5">
        <div class="flex items-center justify-between">
            <h2 class="font-semibold">Ehdollinen renderöinti</h2>
            <Button variant="outline" size="sm" onclick={() => (showDetails = !showDetails)}>
                {showDetails ? "Piilota" : "Näytä"} tiedot
            </Button>
        </div>
        {#if showDetails}
            <p class="mt-4 rounded bg-muted p-3">
                Tämä lohko renderöidään <code>&#123;#if&#125;</code
                >-rakenteella.
            </p>
        {:else}
            <p class="mt-4 text-muted-foreground">
                Tiedot ovat tällä hetkellä piilotettuina.
            </p>
        {/if}
    </section>

    <section class="rounded-lg border bg-card p-5">
        <h2 class="font-semibold">Each-lohkot ja avaimet</h2>
        <div class="mt-4 grid gap-2">
            {#each frameworks as framework, index (framework)}
                {const isSelected = $derived(selected === framework)}
                <Button
                    variant="outline"
                    class="flex h-auto justify-between p-3 text-left {isSelected
                        ? 'border-blue-500 bg-blue-50'
                        : ''}"
                    onclick={() => (selected = framework)}
                >
                    <span>{index + 1}. {framework}</span>
                    {#if isSelected}<span>Valittu</span>{/if}
                </Button>
            {/each}
        </div>
    </section>
<CodeBlock code={pageSource} language="svelte" />
