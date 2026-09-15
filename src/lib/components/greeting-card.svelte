<script lang="ts">
let { name }: { name: string } = $props();
</script>

<article class="rounded-lg border bg-card p-5">
    <p class="text-sm text-muted-foreground">Alikomponentin renderöimä</p>
    <h2 class="mt-1 text-xl font-semibold">Hei, {name}!</h2>
</article>
