import { redirect } from "@sveltejs/kit"
import type { PageServerLoad, Actions } from "./$types"
import { searchRecipes } from "$lib/api/spoonacular"
import { getFavorites } from "$lib/api/favorites"

export const load: PageServerLoad = async ({ url, locals: { safeGetSession, supabase } }) => {
  const { user } = await safeGetSession()

  const query = url.searchParams.get("q") || ""
  const diet = url.searchParams.get("diet") || ""
  const intolerances = url.searchParams.get("intolerances") || ""

  const recipes = await searchRecipes({
    query,
    diet,
    intolerances,
    number: 12,
  })

  let favoriteIds: string[] = []
  if (user) {
    try {
      const favorites = await getFavorites(supabase, user.id)
      favoriteIds = favorites.map((f) => f.recipe_id)
    } catch (err) {
      console.error("Failed to load favorites:", err)
    }
  }

  return {
    recipes,
    user,
    favoriteIds,
  }
}

export const actions: Actions = {
  logout: async ({ locals: { supabase } }) => {
    await supabase.auth.signOut()
    throw redirect(303, "/")
  },
}
