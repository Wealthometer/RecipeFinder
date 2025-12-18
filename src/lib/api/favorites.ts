import type { SupabaseClient } from "@supabase/supabase-js"

export interface Favorite {
  id: string
  user_id: string
  recipe_id: string
  recipe_title: string
  recipe_image: string | null
  created_at: string
}

export async function getFavorites(supabase: SupabaseClient, userId: string): Promise<Favorite[]> {
  const { data, error } = await supabase
    .from("favorites")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })

  if (error) throw error
  return data || []
}

export async function addFavorite(
  supabase: SupabaseClient,
  userId: string,
  recipeId: string,
  recipeTitle: string,
  recipeImage: string | null,
): Promise<void> {
  const { error } = await supabase.from("favorites").insert({
    user_id: userId,
    recipe_id: recipeId,
    recipe_title: recipeTitle,
    recipe_image: recipeImage,
  })

  if (error) throw error
}

export async function removeFavorite(supabase: SupabaseClient, userId: string, recipeId: string): Promise<void> {
  const { error } = await supabase.from("favorites").delete().eq("user_id", userId).eq("recipe_id", recipeId)

  if (error) throw error
}

export async function isFavorite(supabase: SupabaseClient, userId: string, recipeId: string): Promise<boolean> {
  const { data, error } = await supabase
    .from("favorites")
    .select("id")
    .eq("user_id", userId)
    .eq("recipe_id", recipeId)
    .single()

  return !!data && !error
}
