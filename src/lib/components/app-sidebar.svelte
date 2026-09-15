<script lang="ts" module>
import BotIcon from "@lucide/svelte/icons/bot";
import GalleryVerticalEndIcon from "@lucide/svelte/icons/gallery-vertical-end";
import SquareTerminalIcon from "@lucide/svelte/icons/square-terminal";
import { navigation } from "#lib/navigation.js";
import { userState } from "#lib/state/user.svelte.js";

const navBar = {
	user: {
		name: "shadcn",
		email: "m@example.com",
		avatar: "#lib/assets/favicon.svg",
	},
	teams: [
		{
			name: "Sveltekit",
			logo: GalleryVerticalEndIcon,
			plan: "Testiprojekti",
		},
	],
	navMain: navigation.map((section) => ({
		...section,
		icon: section.title === "Svelte" ? SquareTerminalIcon : BotIcon,
		isActive: section.title === "Svelte",
		items: section.items.map(({ title, url }) => ({ title, url })),
	})),
};
</script>

<script lang="ts">
    import * as Sidebar from "#lib/components/ui/sidebar/index.js";
    import NavMain from "./nav-main.svelte";
    import NavUser from "./nav-user.svelte";
    import TeamSwitcher from "./team-switcher.svelte";
    import type { ComponentProps } from "svelte";

    let {
        ref = $bindable(null),
        collapsible = "icon",
        ...restProps
    }: ComponentProps<typeof Sidebar.Root> = $props();
    const currentUser = $derived(
        userState.user
            ? { ...userState.user, avatar: "#lib/assets/favicon.svg" }
            : navBar.user,
    );
</script>

<Sidebar.Root bind:ref {collapsible} {...restProps}>
    <Sidebar.Header>
        <TeamSwitcher teams={navBar.teams} />
    </Sidebar.Header>
    <Sidebar.Content>
        <NavMain items={navBar.navMain} />
    </Sidebar.Content>
    <Sidebar.Footer>
        <NavUser user={currentUser} />
    </Sidebar.Footer>
    <Sidebar.Rail />
</Sidebar.Root>
