<script lang="ts">
import CodeBlock from "#lib/components/code-block.svelte";
import pageSource from "./+page.svelte?raw";

const wordleGrid = $state(
	Array.from({ length: 5 }, () => Array.from({ length: 6 }, () => "")),
);

$inspect(wordleGrid);
</script>

<div class="flex flex-row items-center justify-between w-full h-full">
    <div class="grid grid-cols-5 grid-rows-6 w-fit">
        {#each wordleGrid as row}
            {#each row as cell}
                <div
                    class="bg-white border border-green-500 h-16 aspect-square"
                >
                    {cell}
                </div>
            {/each}
        {/each}
    </div>
    <CodeBlock code={pageSource} language="svelte" />
</div>
