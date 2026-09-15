<script lang="ts">
import CodeBlock from "#lib/components/code-block.svelte";
import FormField from "#lib/components/form-field.svelte";
import GreetingCard from "#lib/components/greeting-card.svelte";
import pageSource from "./+page.svelte?raw";

let name = $state("Svelte");
</script>

<FormField label="Nimi" bind:value={name} />
    <GreetingCard {name} />
<CodeBlock code={pageSource} language="svelte" />
