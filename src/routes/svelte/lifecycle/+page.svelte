<script lang="ts">
import CodeBlock from "#lib/components/code-block.svelte";
import { onMount } from "svelte";
import pageSource from "./+page.svelte?raw";

let mounted = $state(false);
let time = $state("");

onMount(() => {
	mounted = true;
	const timer = window.setInterval(
		() => (time = new Date().toLocaleTimeString()),
		1000,
	);
	return () => window.clearInterval(timer);
});
</script>

<section class="rounded-lg border bg-card p-5">
        <p>Liitetty selaimeen: <strong>{mounted ? "kyllä" : "ei"}</strong></p>
        <p class="mt-2">
            Selaimen kello: <strong>{time || "odotetaan..."}</strong>
        </p>
    </section>
<CodeBlock code={pageSource} language="svelte" />
