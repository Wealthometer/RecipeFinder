<script lang="ts">
	import type { Recipe } from '$lib/types/recipe'
	import { Card, CardContent, CardFooter, CardHeader } from '$lib/components/ui/card.svelte'
	import { Button } from '$lib/components/ui/button.svelte'
	import { Badge } from '$lib/components/ui/badge.svelte'

	interface Props {
		recipe: Recipe
		userId?: string
		isFavorite?: boolean
		onToggleFavorite?: (recipeId: number) => void
	}

	let { recipe, userId, isFavorite = false, onToggleFavorite }: Props = $props()

	function stripHtml(html: string): string {
		return html.replace(/<[^>]*>/g, '')
	}
</script>

<Card class="overflow-hidden hover:shadow-lg transition-shadow">
	<a href="/recipes/{recipe.id}">
		<div class="aspect-video overflow-hidden">
			<img
				src={recipe.image || '/placeholder.svg'}
				alt={recipe.title}
				class="w-full h-full object-cover hover:scale-105 transition-transform"
			/>
		</div>
	</a>
	<CardHeader>
		<h3 class="text-xl font-semibold text-balance line-clamp-2">{recipe.title}</h3>
		<div class="flex gap-2 flex-wrap mt-2">
			{#if recipe.vegetarian}
				<Badge variant="secondary" class="bg-green-100 text-green-800">Vegetarian</Badge>
			{/if}
			{#if recipe.vegan}
				<Badge variant="secondary" class="bg-green-100 text-green-800">Vegan</Badge>
			{/if}
			{#if recipe.glutenFree}
				<Badge variant="secondary" class="bg-blue-100 text-blue-800">Gluten Free</Badge>
			{/if}
		</div>
	</CardHeader>
	<CardContent>
		{#if recipe.readyInMinutes}
			<p class="text-sm text-muted-foreground">Ready in {recipe.readyInMinutes} minutes</p>
		{/if}
	</CardContent>
	<CardFooter class="flex gap-2">
		<Button href="/recipes/{recipe.id}" class="flex-1">View Recipe</Button>
		{#if userId && onToggleFavorite}
			<Button
				variant={isFavorite ? 'default' : 'outline'}
				size="icon"
				onclick={() => onToggleFavorite?.(recipe.id)}
			>
				<svg
					class="w-5 h-5"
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
			</Button>
		{/if}
	</CardFooter>
</Card>
