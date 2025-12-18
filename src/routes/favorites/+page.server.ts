import { redirect } from "@sveltejs/kit"
import type { PageServerLoad } from "./$types"
import { getFavorites } from "$lib/api/favorites"

export const load: PageServerLoad = async ({ locals: { safeGetSession, supabase } }) => {
  const { user } = await safeGetSession()

  if (!user) {
    throw redirect(303, "/auth/login")
  }

  const favorites = await getFavorites(supabase, user.id)

  return {
    favorites,
    user,
  }
}
