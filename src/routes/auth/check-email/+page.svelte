<script lang="ts">
	import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '$lib/components/ui/card.svelte'
	import { Button } from '$lib/components/ui/button.svelte'
</script>

<div class="flex min-h-svh w-full items-center justify-center p-6">
	<div class="w-full max-w-md">
		<Card>
			<CardHeader>
				<CardTitle class="text-2xl">Check your email</CardTitle>
				<CardDescription>
					We've sent you an email with a confirmation link. Please check your inbox and click the
					link to activate your account.
				</CardDescription>
			</CardHeader>
			<CardContent>
				<Button href="/auth/login" class="w-full">Return to login</Button>
			</CardContent>
		</Card>
	</div>
</div>
