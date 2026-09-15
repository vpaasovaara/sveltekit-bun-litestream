export type PageMeta = {
	title: string;
	url: string;
	description: string;
};

export type NavigationSection = {
	title: string;
	url: string;
	items: PageMeta[];
};

export const navigation: NavigationSection[] = [
	{
		title: "Svelte",
		url: "/svelte",
		items: [
			{
				title: "React-vertailu",
				url: "/svelte/react-comparison",
				description: "Nopea käännösopas React-kehittäjille.",
			},
			{
				title: "Reaktiivisuus ja runet",
				url: "/svelte/state",
				description:
					"Tutustu Svelte 5:n tilaan, johdettuihin arvoihin ja efekteihin.",
			},
			{
				title: "Template syntaksi",
				url: "/svelte/template",
				description: "Svelten ohjausrakenteet, ehdot ja listojen renderöinti.",
			},
			{
				title: "Propsit ja komponentit",
				url: "/svelte/composition",
				description: "Tyypitetyt propsit ja komponenttien koostaminen.",
			},
			{
				title: "Renderöinti ja memoisaatio",
				url: "/svelte/rendering",
				description:
					"Miten Svelte seuraa riippuvuuksia ilman manuaalista memoisaatiota.",
			},
			{
				title: "Lomakkeet ja sidonnat",
				url: "/svelte/forms",
				description:
					"Kaksisuuntaiset sidonnat ja kontrolloidut syötteet Sveltessä.",
			},
			{
				title: "Globaali tila",
				url: "/svelte/global-state",
				description: "Kirjautuneen käyttäjän jakaminen singleton-tilan avulla.",
			},
			{
				title: "Elinkaari ja selain-API:t",
				url: "/svelte/lifecycle",
				description:
					"Elinkaarifunktiot ja selainkoodin suorittaminen turvallisesti.",
			},
			{
				title: "Actionit",
				url: "/svelte/actions",
				description:
					"Uudelleenkäytettävän DOM-käyttäytymisen lisääminen actioneilla.",
			},
			{
				title: "Siirtymät ja animaatiot",
				url: "/svelte/transitions",
				description:
					"Deklaratiiviset siirtymät DOM:iin tuleville ja poistuville elementeille.",
			},
			{
				title: "Erikoiselementit",
				url: "/svelte/special-elements",
				description: "Svelten dokumentti-, selain- ja virherajaelementit.",
			},
			{
				title: "Web-komponentit",
				url: "/svelte/web-components",
				description:
					"Svelte-komponenttien käyttäminen mukautettuina elementteinä.",
			},
			{
				title: "Wordle",
				url: "/svelte/wordle",
				description:
					"Pieni sovellus, joka kokoaa yhteen Svelten ydinkonsepteja.",
			},
		],
	},
	{
		title: "SvelteKit",
		url: "/kit",
		items: [
			{
				title: "Reititys ja layoutit",
				url: "/kit/routing",
				description: "Tiedostopohjainen reititys ja sisäkkäiset layoutit.",
			},
			{
				title: "Remote-funktiot",
				url: "/kit/remote-functions",
				description: "Tyypitetyt palvelinkyselyt, lomakkeet ja komennot.",
			},
			{
				title: "Navigointi",
				url: "/kit/navigation",
				description: "SvelteKitin linkit ja ohjelmallinen navigointi.",
			},
			{
				title: "Hookit",
				url: "/kit/hooks",
				description: "Pyyntörajalla suoritettavat hookit ja käsittelijät.",
			},
			{
				title: "Virheet ja lataus",
				url: "/kit/errors",
				description:
					"Odotettujen virheiden, renderöintivirheiden ja lataustilojen käsittely.",
			},
		],
	},
];

export function getPageMeta(pathname: string): PageMeta {
	const page = navigation
		.flatMap((section) => section.items)
		.find((item) => item.url === pathname);

	if (page) {
		return page;
	}

	if (pathname === "/") {
		return {
			title: "Litestream ja Remote-funktiot",
			url: "/",
			description:
				"SvelteKit-esimerkki Bun SQLite -ajurin ja Litestreamin kanssa.",
		};
	}

	return {
		title: "Sivu",
		url: pathname,
		description: "",
	};
}
