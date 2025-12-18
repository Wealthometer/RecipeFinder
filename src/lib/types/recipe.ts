export interface Recipe {
  id: number
  title: string
  image: string
  imageType?: string
  readyInMinutes?: number
  servings?: number
  summary?: string
  instructions?: string
  extendedIngredients?: Ingredient[]
  diets?: string[]
  vegan?: boolean
  vegetarian?: boolean
  glutenFree?: boolean
  dairyFree?: boolean
}

export interface Ingredient {
  id: number
  name: string
  amount: number
  unit: string
  original: string
}

export interface SearchParams {
  query?: string
  diet?: string
  intolerances?: string
  number?: number
  offset?: number
}
