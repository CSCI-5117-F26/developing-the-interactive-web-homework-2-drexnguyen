<script>
	let { children, checked = false } = $props();
</script>

<label class="checkbox is-flex">
	<input type="checkbox" checked={checked}/>
	{#if children}
		{@render children()}
	{/if}
</label>
