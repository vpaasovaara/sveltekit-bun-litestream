<script lang="ts">
    import { goto } from "$app/navigation";
    import { Button } from "#lib/components/ui/button/index.js";
    import { Input } from "#lib/components/ui/input/index.js";
    import { userState } from "#lib/state/user.svelte.js";

    let email = $state("");
    let password = $state("");
    let errorMessage = $state("");
    let isSubmitting = $state(false);

    async function login(event: SubmitEvent) {
        event.preventDefault();
        errorMessage = "";
        isSubmitting = true;

        const response = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ email, password }),
        });
        const result = (await response.json()) as {
            error?: string;
            user?: NonNullable<typeof userState.user>;
        };

        isSubmitting = false;
        if (!response.ok || !result.user) {
            errorMessage = result.error ?? "Kirjautuminen epäonnistui.";
            return;
        }

        userState.setUser(result.user);
        await goto("/");
    }
</script>

<svelte:head><title>Kirjaudu sisään</title></svelte:head>

<div class="mx-auto flex min-h-[calc(100vh-2rem)] w-full max-w-md items-center">
    <form class="w-full space-y-6 rounded-lg border bg-card p-6 shadow-sm" onsubmit={login}>
        <div>
            <p class="text-sm font-medium text-blue-600">SvelteKit-esimerkit</p>
            <h1 class="mt-1 text-2xl font-bold">Kirjaudu sisään</h1>
            <p class="mt-2 text-sm text-muted-foreground">Kirjaudu nähdäksesi esimerkkisovelluksen.</p>
        </div>
        <label class="grid gap-2 text-sm">
            Sähköposti
            <Input type="email" bind:value={email} autocomplete="email" required />
        </label>
        <label class="grid gap-2 text-sm">
            Salasana
            <Input type="password" bind:value={password} autocomplete="current-password" required />
        </label>
        {#if errorMessage}<p class="rounded bg-red-50 p-3 text-sm text-red-700">{errorMessage}</p>{/if}
        <Button class="w-full" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Kirjaudutaan..." : "Kirjaudu sisään"}
        </Button>
        <p class="text-center text-sm text-muted-foreground">
            Ei vielä tiliä? <a class="text-blue-600 underline" href="/register">Rekisteröidy</a>
        </p>
    </form>
</div>
