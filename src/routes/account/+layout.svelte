<script>
	const { children } = $props();
</script>

<div class="columns container">
	<div class="column container"><form method="POST">{@render children()}</form></div>
	<div class="column container"></div>
</div>
