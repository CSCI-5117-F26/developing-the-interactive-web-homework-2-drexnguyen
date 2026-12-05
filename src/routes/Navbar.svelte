<script lang="ts">
	let { children } = $props();
</script>

<nav class="navbar" id="nav-container">
	<div class="navbar-brand">
		<h1 class="is-size-3">tada</h1>
	</div>
	
	{@render children()}
</nav>

<style>
	#nav-container {
		padding: 1em 0em;
	}
</style>
