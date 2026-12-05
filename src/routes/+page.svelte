<script>
	import Button from '#lib/components/Button.svelte';
</script>

<div class="container has-text-centered">
	<h1 class="is-size-3">Welcome to the TADA app</h1>
	<p>Except it's just a tad boring. As boring as these todos. Login to get started!</p>
	<div class="buttons p-4">
		<a href="/signup" class="button">signup</a>
		<a href="/login" class="button">login</a>
	</div>
</div>

<style>
	.buttons {
		display: block;
		margin: auto;
	}
</style>