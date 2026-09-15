<script lang="ts">
    import { goto } from "$app/navigation";
    import { Button } from "#lib/components/ui/button/index.js";
    import { Input } from "#lib/components/ui/input/index.js";

    let name = $state("");
    let email = $state("");
    let password = $state("");
    let errorMessage = $state("");
    let isSubmitting = $state(false);

    async function register(event: SubmitEvent) {
        event.preventDefault();
        errorMessage = "";
        isSubmitting = true;

        const response = await fetch("/api/auth/register", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ name, email, password }),
        });
        const result = (await response.json()) as { error?: string };

        isSubmitting = false;
        if (!response.ok) {
            errorMessage = result.error ?? "Rekisteröinti epäonnistui.";
            return;
        }

        await goto("/login");
    }
</script>

<svelte:head><title>Rekisteröidy</title></svelte:head>

<div class="mx-auto flex min-h-[calc(100vh-2rem)] w-full max-w-md items-center">
    <form class="w-full space-y-6 rounded-lg border bg-card p-6 shadow-sm" onsubmit={register}>
        <div>
            <p class="text-sm font-medium text-blue-600">SvelteKit-esimerkit</p>
            <h1 class="mt-1 text-2xl font-bold">Luo käyttäjätili</h1>
            <p class="mt-2 text-sm text-muted-foreground">Luo tili kokeillaksesi kirjautumista ja globaalia käyttäjätilaa.</p>
        </div>
        <label class="grid gap-2 text-sm">
            Nimi
            <Input bind:value={name} autocomplete="name" minlength={2} required />
        </label>
        <label class="grid gap-2 text-sm">
            Sähköposti
            <Input type="email" bind:value={email} autocomplete="email" required />
        </label>
        <label class="grid gap-2 text-sm">
            Salasana
            <Input type="password" bind:value={password} autocomplete="new-password" minlength={8} required />
        </label>
        {#if errorMessage}<p class="rounded bg-red-50 p-3 text-sm text-red-700">{errorMessage}</p>{/if}
        <Button class="w-full" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Rekisteröidään..." : "Rekisteröidy"}
        </Button>
        <p class="text-center text-sm text-muted-foreground">
            Onko sinulla jo tili? <a class="text-blue-600 underline" href="/login">Kirjaudu sisään</a>
        </p>
    </form>
</div>
