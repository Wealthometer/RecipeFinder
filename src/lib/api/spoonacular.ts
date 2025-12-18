import type { Recipe, SearchParams } from "$lib/types/recipe"

// Note: Users will need to add SPOONACULAR_API_KEY to their environment variables
const API_KEY = import.meta.env.SPOONACULAR_API_KEY || "demo"
const BASE_URL = "https://api.spoonacular.com"

export async function searchRecipes(params: SearchParams): Promise<{ results: Recipe[]; totalResults: number }> {
  const queryParams = new URLSearchParams({
    apiKey: API_KEY,
    number: (params.number || 12).toString(),
    offset: (params.offset || 0).toString(),
    addRecipeInformation: "true",
    fillIngredients: "true",
  })

  if (params.query) queryParams.append("query", params.query)
  if (params.diet && params.diet !== "all") queryParams.append("diet", params.diet)
  if (params.intolerances) queryParams.append("intolerances", params.intolerances)

  const response = await fetch(`${BASE_URL}/recipes/complexSearch?${queryParams}`)
  if (!response.ok) throw new Error("Failed to fetch recipes")

  return await response.json()
}

export async function getRecipeDetails(id: number): Promise<Recipe> {
  const response = await fetch(`${BASE_URL}/recipes/${id}/information?apiKey=${API_KEY}`)
  if (!response.ok) throw new Error("Failed to fetch recipe details")

  return await response.json()
}
