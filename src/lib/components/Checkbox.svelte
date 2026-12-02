<script>
	let { children, ...restProps } = $props();
</script>

<label class="checkbox is-flex">
	<input type="checkbox" {...restProps}/>
	{#if children}
		{@render children()}
	{/if}
</label>
