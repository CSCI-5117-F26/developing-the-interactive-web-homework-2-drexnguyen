<script>
	import { authClient } from '#lib/auth.client.ts';
	import Button from '#lib/components/Button.svelte';
	import { goto } from '$app/navigation';

	let email = $state('');
	let password = $state('');

	async function signup() {
		const { data, error } = await authClient.signUp.email(
			{ email, password, name, callbackURL: '/' },
			{
				onRequest: (ctx) => {},
				onSuccess: (ctx) => {
					goto('/');
				},
				onError: (ctx) => {
					alert('Error');
				}
			}
		);
	}
</script>

<form>
	<div class="field">
		<label class="label">Enter an email:</label>
		<div class="control">
			<input bind:value={email} class="input" type="email" placeholder="email" />
		</div>
	</div>
	<div class="field">
		<label class="label">Enter a password:</label>
		<div class="control">
			<input bind:value={password} class="input" type="password" placeholder="password" />
		</div>
	</div>
	<div class="control">
		<Button onclick={signup}>Submit</Button>
	</div>
</form>
