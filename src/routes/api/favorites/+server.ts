import { json, error } from "@sveltejs/kit"
import type { RequestHandler } from "./$types"
import { addFavorite, removeFavorite } from "$lib/api/favorites"

export const POST: RequestHandler = async ({ request, locals: { safeGetSession, supabase } }) => {
  const { user } = await safeGetSession()

  if (!user) {
    throw error(401, "Unauthorized")
  }

  try {
    const { recipeId, recipeTitle, recipeImage } = await request.json()

    await addFavorite(supabase, user.id, recipeId, recipeTitle, recipeImage)

    return json({ success: true })
  } catch (err) {
    console.error("Error adding favorite:", err)
    throw error(500, "Failed to add favorite")
  }
}

export const DELETE: RequestHandler = async ({ request, locals: { safeGetSession, supabase } }) => {
  const { user } = await safeGetSession()

  if (!user) {
    throw error(401, "Unauthorized")
  }

  try {
    const { recipeId } = await request.json()

    await removeFavorite(supabase, user.id, recipeId)

    return json({ success: true })
  } catch (err) {
    console.error("Error removing favorite:", err)
    throw error(500, "Failed to remove favorite")
  }
}
