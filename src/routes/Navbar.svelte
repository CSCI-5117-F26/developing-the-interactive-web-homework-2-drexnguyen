<script lang="ts">
	let { children } = $props();
</script>

<nav class="navbar" id="nav-container" style="position:sticky; top:0">
	<div class="navbar-brand">
		<a href="/" class="is-size-3 has-text-dark">tada</a>
	</div>
	{@render children()}
</nav>

<style>
	#nav-container {
		padding: 1em 0em;
	}
</style>
