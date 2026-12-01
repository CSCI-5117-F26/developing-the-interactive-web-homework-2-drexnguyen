<script> 
    import { authClient } from "#lib/auth.client.ts";
    import Button from '#lib/components/Button.svelte';
	import { goto } from "$app/navigation";

    let email = $state("");
    let password = $state("");

    async function signin() {
        const res = await authClient.signIn.email({ email: email, password: password});
        if (res.data) {
            goto("/");
        }
    };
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
	<!-- <div class="field">
		<label class="label">Re-enter password:</label>
		<div class="control">
			<input class="input" type="password" placeholder="password" />
		</div>
	</div> -->

	<div class="control">
		<Button onclick={signin}>Submit</Button>
	</div>
</form>
