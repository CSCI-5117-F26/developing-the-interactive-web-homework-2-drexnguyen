<script>
	import { authClient } from '#lib/auth.client.ts';
	import AccountWarning from '#lib/components/AccountWarning.svelte';
	import Button from '#lib/components/Button.svelte';
	import Input from '#lib/components/Input.svelte';
	import { goto } from '$app/navigation';

	let email = $state('');
	let password = $state('');
	let rememberMe = $state(false);

	let isFormValid = $derived(email && password);

	const ERROR_CODES = {
		INVALID_EMAIL: 'Invalid email.',
		INVALID_EMAIL_OR_PASSWORD: 'Incorrect email or password.'
	};

	let invalid = $state(false);
	let errorMsg = $state('');

	function clearMsg() {
		invalid = false;
		errorMsg = '';
	}

	async function login(event) {
		event.preventDefault();
		const res = await authClient.signIn.email(
			{
				email: email,
				password: password,
				callbackURL: '/todos',
				rememberMe: rememberMe
			},
			{
				onSuccess: () => {
					goto('/todos');
				},
				onError: (ctx) => {
					invalid = true;
					errorMsg = ERROR_CODES[ctx.error.code] || 'Something went wrong! Please try again later.';
					return;
				}
			}
		);
	}
</script>

{#if invalid}
	<AccountWarning><button class="delete" onclick={clearMsg}></button>{errorMsg}</AccountWarning>
{/if}

<h1 class="is-size-3 has-text-centered">Login</h1>
<p class="pb-4 has-text-centered">Get back to your todos.</p>
<div class="field">
	<div class="control">
		<Input bind:value={email} class="input" type="email" placeholder="email" >Enter your email:</Input>
	</div>
</div>
<div class="field">
	<div class="control">
		<Input bind:value={password} class="input" type="password" placeholder="password">Enter your password:</Input>
	</div>
</div>
<div class="control container is-flex is-justify-content-center is-align-items-center pt-4">
	<Button disabled={!isFormValid} class="button is-primary" onclick={login}>Login</Button>
</div>
<p class="pt-4 has-text-centered">Don't have an account? <a href="./signup">Signup here</a></p>
