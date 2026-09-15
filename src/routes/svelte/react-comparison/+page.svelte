<script lang="ts">
import CodeBlock from "#lib/components/code-block.svelte";
import pageSource from "./+page.svelte?raw";

const comparisons = [
	{ topic: "Tila", react: "useState(0)", svelte: "$state(0)" },
	{ topic: "Johdettu arvo", react: "useMemo(...)", svelte: "$derived(...)" },
	{ topic: "Efekti", react: "useEffect(...)", svelte: "$effect(...)" },
	{
		topic: "Ehdot",
		react: "{open && <Panel />}",
		svelte: "{#if open}...{/if}",
	},
	{
		topic: "Listat",
		react: "items.map(...)",
		svelte: "{#each items as item}...{/each}",
	},
	{ topic: "Syötteet", react: "value + onChange", svelte: "bind:value" },
];
</script>

{#snippet comparisonRow(topic: string, react: string, svelte: string)}
    <tr class="border-t">
        <td class="p-3 font-medium">{topic}</td>
        <td class="p-3"><code>{react}</code></td>
        <td class="p-3"><code>{svelte}</code></td>
    </tr>
{/snippet}

<div class="overflow-hidden rounded-lg border">
        <table class="w-full text-left text-sm">
            <thead class="bg-muted"
                ><tr
                    ><th class="p-3">Aihe</th><th class="p-3">React</th><th
                        class="p-3">Svelte</th
                    ></tr
                >                </thead
                >
                <tbody>
                    {#each comparisons as comparison}
                        {@render comparisonRow(comparison.topic, comparison.react, comparison.svelte)}
                    {/each}
                </tbody>
        </table>
    </div>
<CodeBlock code={pageSource} language="svelte" />
