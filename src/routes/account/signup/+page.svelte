<script>
	import { authClient } from '#lib/auth.client.ts';
	import Button from '#lib/components/Button.svelte';
	import { goto } from '$app/navigation';
	import AccountWarning from '#lib/components/AccountWarning.svelte';

	const ERROR_CODES = {
		INVALID_EMAIL: 'Invalid email',
		VALIDATION_ERROR: 'Invalid email',
		PASSWORD_TOO_SHORT: 'Password is too short. Minimum is 8 characters.',
		PASSWORD_TOO_LONG: 'Password is too long. Maximum is 128 characters',
		USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: 'An account with this email already exists.'
	};

	let email = $state('');
	let password = $state('');
	let rePassword = $state('');

	let isFormValid = $derived(email && password);
	let invalid = $state(false);
	let errorMsg = $state('');

	function clearMsg() {
		invalid = false;
		errorMsg = '';
	}

	async function signUp(event) {
		event.preventDefault();

		const res = await authClient.signUp.email(
			{
				email: email,
				name: '',
				password: password,
				callbackURL: '/home'
			},
			{
				onSuccess: () => {
					goto('/todos');
				},
				onError: async (ctx) => {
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

	<h1 class="is-size-3 has-text-centered">Signup</h1>
	<p class="pb-4 has-text-centered">Create an account to get started.</p>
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
	<div class="control container is-flex is-justify-content-center is-align-items-center">
		<Button disabled={!isFormValid} class="button is-primary" onclick={signUp}>Submit</Button>
	</div>

	<p class="pt-4 has-text-centered">Already have an account? <a href="./login">Login here</a></p>

