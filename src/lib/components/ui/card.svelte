<script lang="ts">
	import { cn } from '$lib/utils'

	interface CardProps {
		class?: string
		children?: any
	}

	let { class: className, children }: CardProps = $props()
</script>

<div
	class={cn('rounded-lg border bg-card text-card-foreground shadow-sm', className)}
>
	{@render children?.()}
</div>

<script lang="ts" module>
	export { default as CardHeader } from './card-header.svelte'
	export { default as CardTitle } from './card-title.svelte'
	export { default as CardDescription } from './card-description.svelte'
	export { default as CardContent } from './card-content.svelte'
	export { default as CardFooter } from './card-footer.svelte'
</script>
