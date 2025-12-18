import { createServerClient } from "@supabase/ssr"

export function createClient(cookies: {
  get: (name: string) => string | undefined
  set: (name: string, value: string, options: any) => void
}) {
  return createServerClient(import.meta.env.VITE_SUPABASE_URL!, import.meta.env.VITE_SUPABASE_ANON_KEY!, {
    cookies: {
      get(key) {
        return cookies.get(key)
      },
      set(key, value, options) {
        cookies.set(key, value, options)
      },
      remove(key, options) {
        cookies.set(key, "", { ...options, maxAge: 0 })
      },
    },
  })
}
