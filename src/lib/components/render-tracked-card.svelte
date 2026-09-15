<script lang="ts">
import { untrack } from "svelte";

let { value }: { value: number } = $props();
let reactiveWorkCount = $state(0);

$effect(() => {
	value;
	untrack(() => (reactiveWorkCount += 1));
});
</script>

<div class="rounded-lg border bg-card p-5">
    <p class="text-sm text-muted-foreground">Lapsikomponentti</p>
    <p class="mt-2">Vastaanotettu arvo: <strong>{value}</strong></p>
    <p class="mt-2 text-sm text-muted-foreground">
        Propin perusteella suoritettu reaktiivinen työ: {reactiveWorkCount} kertaa
    </p>
</div>
