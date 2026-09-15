<script lang="ts">
import Highlight from "svelte-highlight";
import javascript from "svelte-highlight/languages/javascript";
import svelte from "svelte-highlight/languages/svelte";
import typescript from "svelte-highlight/languages/typescript";
import type { LanguageType } from "svelte-highlight";
import "svelte-highlight/styles/github-dark.css";

type LanguageName = "javascript" | "svelte" | "typescript";

let {
	code,
	language = "typescript",
	summary = "Näytä sivun lähdekoodi",
}: {
	code: string;
	language?: LanguageName;
	summary?: string;
} = $props();

const languages: Record<LanguageName, LanguageType<string>> = {
	javascript,
	svelte,
	typescript,
};
</script>

<details class="overflow-hidden rounded-lg border bg-card">
    <summary class="cursor-pointer px-4 py-3 text-sm font-medium hover:bg-muted">
        {summary}
    </summary>
    <div class="overflow-x-auto bg-slate-950 text-sm">
        <Highlight {code} language={languages[language]} />
    </div>
</details>
