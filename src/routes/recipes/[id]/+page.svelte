<script lang="ts">
	import { invalidateAll } from '$app/navigation'
	import { Button } from '$lib/components/ui/button.svelte'
	import { Badge } from '$lib/components/ui/badge.svelte'
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card.svelte'

	let { data } = $props()
	let { recipe, user, isFavorite } = data

	async function handleToggleFavorite() {
		if (!user) return

		try {
			const response = await fetch('/api/favorites', {
				method: isFavorite ? 'DELETE' : 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					recipeId: recipe.id.toString(),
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

	function stripHtml(html: string): string {
		return html.replace(/<[^>]*>/g, '')
	}
</script>

<div class="min-h-svh bg-gradient-to-b from-orange-50 to-white">
	<div class="container mx-auto px-4 py-8">
		<!-- Header with favorite button -->
		<div class="flex items-center justify-between mb-6">
			<Button href="/recipes" variant="ghost">
				<svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M15 19l-7-7 7-7"
					/>
				</svg>
				Back to recipes
			</Button>
			{#if user}
				<Button
					variant={isFavorite ? 'default' : 'outline'}
					onclick={handleToggleFavorite}
					class={isFavorite ? 'bg-red-500 hover:bg-red-600' : ''}
				>
					<svg
						class="w-5 h-5 mr-2"
						fill={isFavorite ? 'currentColor' : 'none'}
						stroke="currentColor"
						viewBox="0 0 24 24"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
						/>
					</svg>
					{isFavorite ? 'Remove from favorites' : 'Add to favorites'}
				</Button>
			{/if}
		</div>

		<div class="max-w-4xl mx-auto">
			<div class="aspect-video overflow-hidden rounded-lg mb-6">
				<img
					src={recipe.image || '/placeholder.svg'}
					alt={recipe.title}
					class="w-full h-full object-cover"
				/>
			</div>

			<h1 class="text-4xl font-bold text-balance mb-4 text-orange-900">{recipe.title}</h1>

			<div class="flex gap-2 flex-wrap mb-6">
				{#if recipe.vegetarian}
					<Badge class="bg-green-100 text-green-800">Vegetarian</Badge>
				{/if}
				{#if recipe.vegan}
					<Badge class="bg-green-100 text-green-800">Vegan</Badge>
				{/if}
				{#if recipe.glutenFree}
					<Badge class="bg-blue-100 text-blue-800">Gluten Free</Badge>
				{/if}
				{#if recipe.dairyFree}
					<Badge class="bg-blue-100 text-blue-800">Dairy Free</Badge>
				{/if}
			</div>

			<div class="grid md:grid-cols-2 gap-4 mb-8">
				{#if recipe.readyInMinutes}
					<Card>
						<CardContent class="pt-6">
							<p class="text-sm text-muted-foreground">Ready in</p>
							<p class="text-2xl font-semibold">{recipe.readyInMinutes} minutes</p>
						</CardContent>
					</Card>
				{/if}
				{#if recipe.servings}
					<Card>
						<CardContent class="pt-6">
							<p class="text-sm text-muted-foreground">Servings</p>
							<p class="text-2xl font-semibold">{recipe.servings}</p>
						</CardContent>
					</Card>
				{/if}
			</div>

			{#if recipe.summary}
				<Card class="mb-8">
					<CardHeader>
						<CardTitle>About</CardTitle>
					</CardHeader>
					<CardContent>
						<p class="text-pretty">{@html recipe.summary}</p>
					</CardContent>
				</Card>
			{/if}

			{#if recipe.extendedIngredients && recipe.extendedIngredients.length > 0}
				<Card class="mb-8">
					<CardHeader>
						<CardTitle>Ingredients</CardTitle>
					</CardHeader>
					<CardContent>
						<ul class="space-y-2">
							{#each recipe.extendedIngredients as ingredient}
								<li class="flex items-start">
									<svg
										class="w-5 h-5 text-orange-600 mr-2 mt-0.5 flex-shrink-0"
										fill="currentColor"
										viewBox="0 0 20 20"
									>
										<path
											fill-rule="evenodd"
											d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
											clip-rule="evenodd"
										/>
									</svg>
									<span>{ingredient.original}</span>
								</li>
							{/each}
						</ul>
					</CardContent>
				</Card>
			{/if}

			{#if recipe.instructions}
				<Card>
					<CardHeader>
						<CardTitle>Instructions</CardTitle>
					</CardHeader>
					<CardContent>
						<div class="prose max-w-none">
							{@html recipe.instructions}
						</div>
					</CardContent>
				</Card>
			{/if}
		</div>
	</div>
</div>
