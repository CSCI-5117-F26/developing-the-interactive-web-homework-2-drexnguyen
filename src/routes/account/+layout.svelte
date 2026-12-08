<script lang="ts">
    import img from '#lib/assets/tada.png'
	const { children } = $props();
</script>

<div class="columns container">
	<div class="column is-flex is-justify-content-center is-align-items-center container" style="width:100%"><form method="POST" style="width:100%">{@render children()}</form></div>
	<div class="column is-hidden-mobile" style="background-image: url({img}); background-size:cover; background-repeat: no-repeat; background-position: center"></div>
</div>

<style>
    .container {
        height: 80vh;
    }
</style>
