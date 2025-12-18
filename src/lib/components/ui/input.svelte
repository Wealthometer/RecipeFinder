<script lang="ts">
	import { cn } from '$lib/utils'

	interface Props {
		type?: string
		value?: string
		placeholder?: string
		required?: boolean
		disabled?: boolean
		id?: string
		class?: string
	}

	let {
		type = 'text',
		value = $bindable(''),
		placeholder,
		required = false,
		disabled = false,
		id,
		class: className
	}: Props = $props()
</script>

<input
	{type}
	bind:value
	{placeholder}
	{required}
	{disabled}
	{id}
	class={cn(
		'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
		className
	)}
/>
