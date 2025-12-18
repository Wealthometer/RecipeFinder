<script lang="ts">
	import { createClient } from '$lib/supabase/client'
	import { goto } from '$app/navigation'
	import { Button } from '$lib/components/ui/button.svelte'
	import { Input } from '$lib/components/ui/input.svelte'
	import { Label } from '$lib/components/ui/label.svelte'
	import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '$lib/components/ui/card.svelte'

	let email = $state('')
	let password = $state('')
	let repeatPassword = $state('')
	let error = $state<string | null>(null)
	let isLoading = $state(false)

	async function handleSignUp(e: Event) {
		e.preventDefault()
		const supabase = createClient()
		isLoading = true
		error = null

		if (password !== repeatPassword) {
			error = 'Passwords do not match'
			isLoading = false
			return
		}

		try {
			const { error: signUpError } = await supabase.auth.signUp({
				email,
				password,
				options: {
					emailRedirectTo: `${window.location.origin}/recipes`
				}
			})
			if (signUpError) throw signUpError
			goto('/auth/check-email')
		} catch (err) {
			error = err instanceof Error ? err.message : 'An error occurred'
		} finally {
			isLoading = false
		}
	}
</script>

<div class="flex min-h-svh w-full items-center justify-center p-6">
	<div class="w-full max-w-sm">
		<Card>
			<CardHeader>
				<CardTitle class="text-2xl">Sign up</CardTitle>
				<CardDescription>Create a new account</CardDescription>
			</CardHeader>
			<CardContent>
				<form onsubmit={handleSignUp}>
					<div class="flex flex-col gap-6">
						<div class="grid gap-2">
							<Label for="email">Email</Label>
							<Input
								id="email"
								type="email"
								placeholder="m@example.com"
								required
								bind:value={email}
							/>
						</div>
						<div class="grid gap-2">
							<Label for="password">Password</Label>
							<Input id="password" type="password" required bind:value={password} />
						</div>
						<div class="grid gap-2">
							<Label for="repeat-password">Repeat Password</Label>
							<Input id="repeat-password" type="password" required bind:value={repeatPassword} />
						</div>
						{#if error}
							<p class="text-sm text-red-500">{error}</p>
						{/if}
						<Button type="submit" class="w-full" disabled={isLoading}>
							{isLoading ? 'Creating account...' : 'Sign up'}
						</Button>
					</div>
					<div class="mt-4 text-center text-sm">
						Already have an account?
						<a href="/auth/login" class="underline underline-offset-4">Login</a>
					</div>
				</form>
			</CardContent>
		</Card>
	</div>
</div>
