<script lang="ts">
import CodeBlock from "#lib/components/code-block.svelte";
import pageSource from "./+page.svelte?raw";

function autofocus(node: HTMLInputElement) {
	node.focus();
	return { destroy() {} };
}
</script>

<section class="rounded-lg border bg-card p-5">
        <label class="grid gap-2 text-sm"
            >Tämä syöte käyttää <code>use:autofocus</code>-actionia<input
                use:autofocus
                class="rounded border p-2"
                placeholder="Kohdistus tapahtuu automaattisesti"
            /></label
        >
    </section>
<CodeBlock code={pageSource} language="svelte" />
