import { error } from "@sveltejs/kit"
import type { PageServerLoad } from "./$types"
import { getRecipeDetails } from "$lib/api/spoonacular"
import { isFavorite } from "$lib/api/favorites"

export const load: PageServerLoad = async ({ params, locals: { safeGetSession, supabase } }) => {
  const { user } = await safeGetSession()

  try {
    const recipe = await getRecipeDetails(Number.parseInt(params.id))

    let isFav = false
    if (user) {
      try {
        isFav = await isFavorite(supabase, user.id, params.id)
      } catch (err) {
        console.error("Failed to check favorite status:", err)
      }
    }

    return {
      recipe,
      user,
      isFavorite: isFav,
    }
  } catch (err) {
    throw error(404, "Recipe not found")
  }
}
