<script lang="ts">
import CodeBlock from "#lib/components/code-block.svelte";
import { Button } from "#lib/components/ui/button/index.js";
import pageSource from "./+page.svelte?raw";

import { fade, fly } from "svelte/transition";
let visible = $state(true);
</script>

<section class="rounded-lg border bg-card p-5">
        <Button onclick={() => (visible = !visible)}
            >{visible ? "Poista" : "Lisää"} paneeli</Button
        >
        {#if visible}
            <div
                class="mt-4 rounded bg-blue-50 p-5"
                in:fly={{ y: 20 }}
                out:fade={{ duration: 300 }}
            >
                Tämä paneeli tulee näkyviin ja poistuu siirtymän avulla.
            </div>
        {/if}
    </section>
<CodeBlock code={pageSource} language="svelte" />
