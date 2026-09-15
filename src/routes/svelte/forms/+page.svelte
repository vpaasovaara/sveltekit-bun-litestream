<script lang="ts">
import CodeBlock from "#lib/components/code-block.svelte";
import FormField from "#lib/components/form-field.svelte";
import { Button } from "#lib/components/ui/button/index.js";
import pageSource from "./+page.svelte?raw";

let name = $state("");
let plan = $state("team");
let submitted = $state(false);
</script>

<form
        class="grid gap-4 rounded-lg border bg-card p-5"
        onsubmit={(event) => {
            event.preventDefault();
            submitted = true;
        }}
    >
        <FormField label="Nimi" bind:value={name} placeholder="Ada Lovelace" />
        <fieldset class="grid gap-2">
            <legend class="text-sm font-medium">Paketti</legend>
            <label
                ><input type="radio" bind:group={plan} value="personal" /> Henkilökohtainen</label
            >
            <label
                ><input type="radio" bind:group={plan} value="team" /> Tiimi</label
            >
        </fieldset>
        <Button class="w-fit" type="submit">Lähetä</Button>
        {#if submitted}<p class="rounded bg-green-50 p-3 text-green-700">
                Hei {name || "siellä"} — valitsit paketin {plan === "team"
                    ? "tiimi"
                    : "henkilökohtainen"}.
            </p>{/if}
    </form>
<CodeBlock code={pageSource} language="svelte" />
