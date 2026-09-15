<script lang="ts">
import CodeBlock from "#lib/components/code-block.svelte";
import { Button } from "#lib/components/ui/button/index.js";
import { Input } from "#lib/components/ui/input/index.js";
import {
	addmovieRemote,
	deleteMovieRemote,
	getmoviesRemote,
} from "./remote/movies.remote";
import pageSource from "./+page.svelte?raw";
</script>

<div class="h-screen w-full flex flex-col items-center justify-center">
	<div
		class="flex flex-col justify-start items-center h-full p-6 rounded-md my-20 max-lg: bg-gray-100"
	>
		<form
			{...addmovieRemote.enhance(async ({ submit, element }) => {
				try {
					await submit();
					element.reset();
				} catch (error) {
					console.log("Virhe lomakkeen lähetyksessä:", error);
				}
			})}
			class="px-2 py-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 items-end"
		>
			<div class="flex flex-col">
				<label for="title" class="font-semibold text-sm"
					>Elokuvan nimi</label
				>
				<Input
					{...addmovieRemote.fields.title.as("text")}
					id="title"
				/>
			</div>
			<div class="flex flex-col">
				<label for="releaseYear" class="font-semibold text-sm"
					>Elokuvan vuosi</label
				>
				<Input
					{...addmovieRemote.fields.releaseYear.as("number")}
					id="releaseYear"
				/>
			</div>
			<div>
				<Button type="submit">Lisää elokuva</Button>
			</div>
		</form>
		<ul class="w-full space-y-2">
			<svelte:boundary>
				{#snippet pending()}
					...Haetaan elokuvia
				{/snippet}
				{#snippet failed()}
					Elokuvien haku epäonnistui
				{/snippet}
				{#each await getmoviesRemote() as { id, title, releaseYear } (id)}
					<li
						class="bg-white w-full p-1.5 flex flex-col border border-gray-300 rounded-md"
					>
						<div class="w-full flex flex-row justify-end">
							<Button
								variant="destructive"
								size="sm"
								onclick={async () => {
									try {
										const res = await deleteMovieRemote({
											id,
										});

										if (res.success) {
											await getmoviesRemote().refresh();
										}
									} catch (error) {
										console.log(
											"Virhe elokuvan poistamisessa:",
											error,
										);
									}
								}}>poista</Button
							>
						</div>
						<div class="w-full flex flex-row justify-between">
							<span>Nimi:</span>
							<span class="font-semibold">{title}</span>
						</div>
						<div class="w-full flex flex-row justify-between">
							<span>Vuosi:</span>
							<span class="font-semibold">{releaseYear}</span>
						</div>
					</li>
				{/each}
			</svelte:boundary>
		</ul>
	</div>
	<CodeBlock code={pageSource} language="svelte" />
</div>
