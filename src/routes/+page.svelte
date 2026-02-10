<script lang="ts">
	import { invalidateAll } from "$app/navigation";
	import {
		addmovieRemote,
		deleteMovieRemote,
		getmoviesRemote,
	} from "./remote/movies.remote";
</script>

<div class="h-screen w-full flex flex-col items-center justify-center">
	<div
		class="flex flex-col justify-start items-center h-full p-6 rounded-md my-20 max-lg: bg-gray-100"
	>
		<section class="flex flex-col items-center">
			<h1 class="text-2xl font-bold mb-4">
				Esimerkki Litestreamin käytöstä Bun SQLite ajurin kanssa
			</h1>
		</section>
		<form
			{...addmovieRemote.enhance(async ({ submit, form }) => {
				try {
					await submit();
					form.reset();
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
				<input
					{...addmovieRemote.fields.title.as("text")}
					id="title"
					class="bg-white p-1"
				/>
			</div>
			<div class="flex flex-col">
				<label for="releaseYear" class="font-semibold text-sm"
					>Elokuvan vuosi</label
				>
				<input
					{...addmovieRemote.fields.releaseYear.as("number")}
					id="releaseYear"
					class="bg-white p-1"
				/>
			</div>
			<div>
				<button type="submit" class="bg-blue-500 text-white p-2 rounded"
					>Lisää elokuva</button
				>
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
							<button
								class="text-red-500 bg-gray-200 p-1 rounded-md"
								onclick={async () => {
									try {
										const res = await deleteMovieRemote({
											id,
										});

										if (res.success) {
											await invalidateAll();
										}
									} catch (error) {
										console.log(
											"Virhe elokuvan poistamisessa:",
											error,
										);
									}
								}}>poista</button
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
</div>
