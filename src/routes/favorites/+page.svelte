<script lang="ts">
	import { invalidateAll } from '$app/navigation'
	import { Button } from '$lib/components/ui/button.svelte'
	import { Card, CardContent, CardFooter, CardHeader } from '$lib/components/ui/card.svelte'

	let { data } = $props()

	async function handleRemoveFavorite(recipeId: string) {
		try {
			const response = await fetch('/api/favorites', {
				method: 'DELETE',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ recipeId })
			})

			if (!response.ok) throw new Error('Failed to remove favorite')

			await invalidateAll()
		} catch (err) {
			console.error('Failed to remove favorite:', err)
		}
	}
</script>

<div class="min-h-svh bg-gradient-to-b from-orange-50 to-white">
	<div class="container mx-auto px-4 py-8">
		<div class="flex items-center justify-between mb-8">
			<h1 class="text-4xl font-bold text-orange-900">My Favorites</h1>
			<div class="flex gap-2">
				<Button href="/recipes" variant="outline">Browse Recipes</Button>
				<form method="post" action="/recipes?/logout">
					<Button type="submit" variant="ghost">Logout</Button>
				</form>
			</div>
		</div>

		{#if data.favorites.length > 0}
			<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
				{#each data.favorites as favorite (favorite.id)}
					<Card class="overflow-hidden hover:shadow-lg transition-shadow">
						<a href="/recipes/{favorite.recipe_id}">
							<div class="aspect-video overflow-hidden">
								<img
									src={favorite.recipe_image || '/placeholder.svg'}
									alt={favorite.recipe_title}
									class="w-full h-full object-cover hover:scale-105 transition-transform"
								/>
							</div>
						</a>
						<CardHeader>
							<h3 class="text-xl font-semibold text-balance line-clamp-2">
								{favorite.recipe_title}
							</h3>
						</CardHeader>
						<CardFooter class="flex gap-2">
							<Button href="/recipes/{favorite.recipe_id}" class="flex-1">View Recipe</Button>
							<Button
								variant="destructive"
								size="icon"
								onclick={() => handleRemoveFavorite(favorite.recipe_id)}
							>
								<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
									/>
								</svg>
							</Button>
						</CardFooter>
					</Card>
				{/each}
			</div>
		{:else}
			<div class="text-center py-16">
				<svg
					class="w-24 h-24 mx-auto text-orange-300 mb-4"
					fill="none"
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
				<h2 class="text-2xl font-semibold mb-2 text-orange-900">No favorites yet</h2>
				<p class="text-orange-700 mb-6">Start exploring recipes and save your favorites!</p>
				<Button href="/recipes" class="bg-orange-600 hover:bg-orange-700">Browse Recipes</Button>
			</div>
		{/if}
	</div>
</div>
