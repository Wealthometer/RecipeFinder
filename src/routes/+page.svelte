<script lang="ts">
	import { Button } from '$lib/components/ui/button.svelte'
	import { Input } from '$lib/components/ui/input.svelte'

	let { data } = $props()
</script>

<div class="min-h-svh bg-gradient-to-b from-orange-50 to-white">
	<!-- Hero Section -->
	<div class="container mx-auto px-4 py-16 md:py-24">
		<div class="max-w-3xl mx-auto text-center">
			<h1 class="text-5xl md:text-6xl font-bold text-balance mb-6 text-orange-900">
				Discover Your Next Favorite Recipe
			</h1>
			<p class="text-xl text-orange-700 text-balance mb-8">
				Search thousands of recipes, filter by dietary preferences, and save your favorites all in
				one place
			</p>
			<div class="flex gap-4 justify-center">
				{#if data.user}
					<Button href="/recipes" size="lg" class="bg-orange-600 hover:bg-orange-700">
						Browse Recipes
					</Button>
					<Button href="/favorites" variant="outline" size="lg">My Favorites</Button>
				{:else}
					<Button href="/auth/sign-up" size="lg" class="bg-orange-600 hover:bg-orange-700">
						Get Started
					</Button>
					<Button href="/auth/login" variant="outline" size="lg">Login</Button>
				{/if}
			</div>
		</div>
	</div>

	<!-- Features Section -->
	<div class="container mx-auto px-4 py-16">
		<div class="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
			<div class="text-center">
				<div
					class="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4"
				>
					<svg
						class="w-8 h-8 text-orange-600"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
						/>
					</svg>
				</div>
				<h3 class="text-xl font-semibold mb-2 text-orange-900">Smart Search</h3>
				<p class="text-orange-700">
					Search by ingredients, cuisine, or dish name to find exactly what you want
				</p>
			</div>

			<div class="text-center">
				<div
					class="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4"
				>
					<svg
						class="w-8 h-8 text-orange-600"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
						/>
					</svg>
				</div>
				<h3 class="text-xl font-semibold mb-2 text-orange-900">Dietary Filters</h3>
				<p class="text-orange-700">
					Filter by vegan, vegetarian, gluten-free, and more dietary preferences
				</p>
			</div>

			<div class="text-center">
				<div
					class="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4"
				>
					<svg
						class="w-8 h-8 text-orange-600"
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
				</div>
				<h3 class="text-xl font-semibold mb-2 text-orange-900">Save Favorites</h3>
				<p class="text-orange-700">Create your personal collection of recipes you love</p>
			</div>
		</div>
	</div>
</div>
