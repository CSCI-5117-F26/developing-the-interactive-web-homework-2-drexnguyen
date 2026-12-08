<script lang="ts">
	let { children, value = $bindable(''), ...restProps } = $props();
</script>

<label>
	{#if children}
		{@render children()}
	{/if}</label
>
<input class="input is-flex my-4 py-4" bind:value {...restProps} />

<style>
	.input {
		border: none;
		border-radius: 0px;
		box-shadow: 0 0.1rem rgb(54, 54, 54);
	}
</style>
