<script>
	import heroImg from '#lib/assets/splash-art.png';
</script>

<section class="container hero is-fullwidth-with-navbar">
	<div class="hero-body">
		<div class="container has-text-centered">
			<h1 class="is-size-3 pt-4">Turn your todos into tadas!</h1>
			<p class="pb-4">A simple to-do app. That's all there is to it.</p>
			<div class="buttons p-4">
				<a href="/account/signup" class="button">Signup</a>
				<a href="/account/login" class="button is-primary">Login</a>
			</div>
			<img src={heroImg} alt="John the man sees John the dog at the water fountain" />
		</div>
	</div>
</section>

<style>
	.buttons {
		display: block;
		margin: auto;
	}
	.container {
		background-color: white;
	}
</style>
