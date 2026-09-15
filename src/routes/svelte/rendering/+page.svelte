<script lang="ts">
import CodeBlock from "#lib/components/code-block.svelte";
import { Button } from "#lib/components/ui/button/index.js";
import RenderTrackedCard from "#lib/components/render-tracked-card.svelte";
import childSource from "#lib/components/render-tracked-card.svelte?raw";
import pageSource from "./+page.svelte?raw";

let parentUpdates = $state(0);
let childValue = $state(0);
</script>

<section class="rounded-lg border bg-card p-5">
        <h2 class="font-semibold">Kokeile riippuvuuksien vaikutusta</h2>
        <p class="mt-2 text-sm text-muted-foreground">
            Vanhemman laskuri ei muuta lapselle annettua arvoa. Lapsen
            reaktiivinen työ suoritetaan uudelleen vasta, kun sen prop muuttuu.
        </p>
        <div class="mt-4 flex flex-wrap gap-2">
            <Button onclick={() => parentUpdates++}>
                Päivitä vain vanhempaa ({parentUpdates})
            </Button>
            <Button variant="outline" onclick={() => childValue++}>
                Päivitä lapsen propia ({childValue})
            </Button>
        </div>
    </section>

    <RenderTrackedCard value={childValue} />

    <section class="rounded-lg border bg-muted p-5">
        <h2 class="font-semibold">React-vertailu</h2>
        <p class="mt-2 text-sm text-muted-foreground">
            Reactissa tähän ongelmaan voidaan käyttää <code>memo</code
            >-komponenttia sekä
            <code>useMemo</code>- ja <code>useCallback</code>-hookeja. Sveltessä
            vastaavaa optimointia ei yleensä tarvita vain vanhemman
            tilanmuutoksen vuoksi.
        </p>
    </section>

    <CodeBlock
        code={pageSource}
        language="svelte"
        summary="Näytä tämän sivun lähdekoodi"
    />
<CodeBlock
    code={childSource}
    language="svelte"
    summary="Näytä lapsikomponentin lähdekoodi"
/>
