<script lang="ts">
	import { goto, invalidateAll } from '$app/navigation'
	import { page } from '$app/stores'
	import { Button } from '$lib/components/ui/button.svelte'
	import { Input } from '$lib/components/ui/input.svelte'
	import { Label } from '$lib/components/ui/label.svelte'
	import { Checkbox } from '$lib/components/ui/checkbox.svelte'
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card.svelte'
	import RecipeCard from '$lib/components/recipe-card.svelte'

	let { data } = $props()

	let searchQuery = $state($page.url.searchParams.get('q') || '')
	let selectedDiet = $state($page.url.searchParams.get('diet') || 'all')
	let intolerances = $state({
		dairy: $page.url.searchParams.get('intolerances')?.includes('dairy') || false,
		egg: $page.url.searchParams.get('intolerances')?.includes('egg') || false,
		gluten: $page.url.searchParams.get('intolerances')?.includes('gluten') || false,
		peanut: $page.url.searchParams.get('intolerances')?.includes('peanut') || false,
		sesame: $page.url.searchParams.get('intolerances')?.includes('sesame') || false,
		seafood: $page.url.searchParams.get('intolerances')?.includes('seafood') || false,
		shellfish: $page.url.searchParams.get('intolerances')?.includes('shellfish') || false,
		soy: $page.url.searchParams.get('intolerances')?.includes('soy') || false,
		'tree nut': $page.url.searchParams.get('intolerances')?.includes('tree nut') || false,
		wheat: $page.url.searchParams.get('intolerances')?.includes('wheat') || false
	})
	let showFilters = $state(false)

	function handleSearch(e: Event) {
		e.preventDefault()
		const params = new URLSearchParams()
		if (searchQuery) params.set('q', searchQuery)
		if (selectedDiet && selectedDiet !== 'all') params.set('diet', selectedDiet)

		const activeIntolerances = Object.entries(intolerances)
			.filter(([_, value]) => value)
			.map(([key, _]) => key)

		if (activeIntolerances.length > 0) {
			params.set('intolerances', activeIntolerances.join(','))
		}

		goto(`/recipes?${params.toString()}`)
	}

	async function handleToggleFavorite(recipeId: number) {
		const recipe = data.recipes.results.find((r) => r.id === recipeId)
		if (!recipe || !data.user) return

		const isFav = data.favoriteIds.includes(recipeId.toString())

		try {
			const response = await fetch('/api/favorites', {
				method: isFav ? 'DELETE' : 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					recipeId: recipeId.toString(),
					recipeTitle: recipe.title,
					recipeImage: recipe.image
				})
			})

			if (!response.ok) throw new Error('Failed to toggle favorite')

			await invalidateAll()
		} catch (err) {
			console.error('Failed to toggle favorite:', err)
		}
	}
</script>

<div class="min-h-svh bg-gradient-to-b from-orange-50 to-white">
	<div class="container mx-auto px-4 py-8">
		<!-- Header -->
		<div class="flex items-center justify-between mb-8">
			<h1 class="text-4xl font-bold text-orange-900">Browse Recipes</h1>
			<div class="flex gap-2">
				{#if data.user}
					<Button href="/favorites" variant="outline">My Favorites</Button>
					<form method="post" action="?/logout">
						<Button type="submit" variant="ghost">Logout</Button>
					</form>
				{:else}
					<Button href="/auth/login">Login</Button>
				{/if}
			</div>
		</div>

		<!-- Search and Filters -->
		<form onsubmit={handleSearch} class="mb-8">
			<div class="flex flex-col gap-4">
				<div class="flex flex-col md:flex-row gap-4">
					<div class="flex-1">
						<Input
							type="text"
							placeholder="Search recipes by name or ingredients..."
							bind:value={searchQuery}
							class="w-full"
						/>
					</div>
					<!-- Using native select instead of Select component -->
					<div class="w-full md:w-48">
						<select
							bind:value={selectedDiet}
							class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
						>
							<option value="all">All diets</option>
							<option value="vegetarian">Vegetarian</option>
							<option value="vegan">Vegan</option>
							<option value="gluten-free">Gluten Free</option>
							<option value="ketogenic">Ketogenic</option>
							<option value="paleo">Paleo</option>
						</select>
					</div>
					<Button type="submit" class="bg-orange-600 hover:bg-orange-700">Search</Button>
				</div>

				<!-- Advanced filters toggle and panel -->
				<div>
					<Button
						type="button"
						variant="outline"
						onclick={() => (showFilters = !showFilters)}
						class="w-full md:w-auto"
					>
						<svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
							/>
						</svg>
						{showFilters ? 'Hide' : 'Show'} Advanced Filters
					</Button>
				</div>

				{#if showFilters}
					<Card>
						<CardHeader>
							<CardTitle>Food Intolerances & Allergies</CardTitle>
						</CardHeader>
						<CardContent>
							<div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
								<div class="flex items-center space-x-2">
									<Checkbox id="dairy" bind:checked={intolerances.dairy} />
									<Label for="dairy" class="cursor-pointer">Dairy</Label>
								</div>
								<div class="flex items-center space-x-2">
									<Checkbox id="egg" bind:checked={intolerances.egg} />
									<Label for="egg" class="cursor-pointer">Egg</Label>
								</div>
								<div class="flex items-center space-x-2">
									<Checkbox id="gluten" bind:checked={intolerances.gluten} />
									<Label for="gluten" class="cursor-pointer">Gluten</Label>
								</div>
								<div class="flex items-center space-x-2">
									<Checkbox id="peanut" bind:checked={intolerances.peanut} />
									<Label for="peanut" class="cursor-pointer">Peanut</Label>
								</div>
								<div class="flex items-center space-x-2">
									<Checkbox id="sesame" bind:checked={intolerances.sesame} />
									<Label for="sesame" class="cursor-pointer">Sesame</Label>
								</div>
								<div class="flex items-center space-x-2">
									<Checkbox id="seafood" bind:checked={intolerances.seafood} />
									<Label for="seafood" class="cursor-pointer">Seafood</Label>
								</div>
								<div class="flex items-center space-x-2">
									<Checkbox id="shellfish" bind:checked={intolerances.shellfish} />
									<Label for="shellfish" class="cursor-pointer">Shellfish</Label>
								</div>
								<div class="flex items-center space-x-2">
									<Checkbox id="soy" bind:checked={intolerances.soy} />
									<Label for="soy" class="cursor-pointer">Soy</Label>
								</div>
								<div class="flex items-center space-x-2">
									<Checkbox id="tree-nut" bind:checked={intolerances['tree nut']} />
									<Label for="tree-nut" class="cursor-pointer">Tree Nut</Label>
								</div>
								<div class="flex items-center space-x-2">
									<Checkbox id="wheat" bind:checked={intolerances.wheat} />
									<Label for="wheat" class="cursor-pointer">Wheat</Label>
								</div>
							</div>
						</CardContent>
					</Card>
				{/if}
			</div>
		</form>

		<!-- Results -->
		{#if data.recipes.results.length > 0}
			<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
				{#each data.recipes.results as recipe (recipe.id)}
					<RecipeCard
						{recipe}
						userId={data.user?.id}
						isFavorite={data.favoriteIds.includes(recipe.id.toString())}
						onToggleFavorite={handleToggleFavorite}
					/>
				{/each}
			</div>
		{:else}
			<div class="text-center py-16">
				<p class="text-xl text-orange-700">No recipes found. Try a different search.</p>
			</div>
		{/if}
	</div>
</div>
