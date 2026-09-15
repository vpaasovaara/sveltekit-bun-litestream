<script lang="ts">
import favicon from "#lib/assets/favicon.svg";
import "../app.css";
import { page } from "$app/state";
import { onMount } from "svelte";
import { getPageMeta, navigation } from "#lib/navigation.js";
import { userState } from "#lib/state/user.svelte.js";
import * as Breadcrumb from "#lib/components/ui/breadcrumb/index.js";
import * as Sidebar from "#lib/components/ui/sidebar/index.js";
import { Separator } from "#lib/components/ui/separator/index.js";
import AppSidebar from "#lib/components/app-sidebar.svelte";

const { children } = $props();
const currentMeta = $derived(getPageMeta(page.url.pathname));
const isPublicPage = $derived(
    page.url.pathname === "/login" || page.url.pathname === "/register",
);
const currentSection = $derived(
	navigation.find((section) => page.url.pathname.startsWith(`${section.url}/`))
		?.title ?? "SvelteKit",
);

onMount(() => {
    if (isPublicPage) return;

    fetch("/api/auth/me")
        .then((response) => {
            if (!response.ok) throw new Error("Käyttäjän lataaminen epäonnistui.");
            return response.json() as Promise<{ user: typeof userState.user }>;
        })
        .then(({ user }) => userState.setUser(user))
        .catch((error: unknown) => console.error(error));
});
</script>

<svelte:head>
    <link rel="icon" href={favicon} />
</svelte:head>

{#if isPublicPage}
    <main class="min-h-screen bg-muted/30 p-4">
        {@render children()}
    </main>
{:else}
<Sidebar.Provider>
    <AppSidebar />
    <Sidebar.Inset>
        <header
            class="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12"
        >
            <div class="flex items-center gap-2 px-4">
                <Sidebar.Trigger class="-ms-1" />
                <Separator
                    orientation="vertical"
                    class="me-2 data-[orientation=vertical]:h-4"
                />
                <Breadcrumb.Root>
                    <Breadcrumb.List>
                        <Breadcrumb.Item class="hidden md:block">
                            <Breadcrumb.Link href="/"
                                >SvelteKit-esimerkit</Breadcrumb.Link
                            >
                        </Breadcrumb.Item>
                        <Breadcrumb.Separator class="hidden md:block" />
                        <Breadcrumb.Item>
                            <Breadcrumb.Page
                                >{currentMeta.title}</Breadcrumb.Page
                            >
                        </Breadcrumb.Item>
                    </Breadcrumb.List>
                </Breadcrumb.Root>
            </div>
        </header>
        <div class="flex flex-1 flex-col gap-4 p-4 pt-0">
            <div class="mx-auto flex w-full max-w-5xl flex-col gap-6">
                <div>
                    <p class="text-sm font-medium text-blue-600">
                        {currentSection}
                    </p>
                    <h1 class="text-3xl font-bold">{currentMeta.title}</h1>
                    {#if currentMeta.description}
                        <p class="mt-2 text-muted-foreground">
                            {currentMeta.description}
                        </p>
                    {/if}
                </div>
                {@render children()}
            </div>
        </div>
    </Sidebar.Inset>
</Sidebar.Provider>
{/if}
