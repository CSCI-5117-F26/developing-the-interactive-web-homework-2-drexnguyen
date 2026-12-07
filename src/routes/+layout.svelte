<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import Navbar from './Navbar.svelte';
	import '@fortawesome/fontawesome-free/css/all.min.css';
	import { authClient } from '#lib/auth.client.ts';
	import { goto } from '$app/navigation';

	select_states = ["is-selected", ""];
	
	let { data, children }: LayoutProps = $props();
	let selected = $state("is-selected");

	async function logout() {
		const res = await authClient.signOut({
			fetchOptions: {
				onSuccess: () => {
					goto('/account/login', {invalidateAll: true});
				},
				onError: () => {
					console.log('ERROR: Failed to log out.');
				}
			}
		});
	}
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<Navbar>
	{#if data.session}
		<div class="navbar-menu">
			<div class="navbar-end">
				<div class="navbar-item">
					<button class="button" onclick={logout}>Logout</button>
				</div>
			</div>
		</div>
	{/if}
</Navbar>

{#if data.session}
	<div id="sidebar" class="columns">
		<aside class="menu column is-one-quarter p-0">
			<ul class="menu-list">
				<li><a class={selected} href="/todos">tasks</a></li>
				<li><a class={selected} onclick=()=>{selected="is-selected";}</a>href="/done">done</a></li>
			</ul>
		</aside>
		<div class="column auto px-4 py-0">
			{@render children()}
		</div>
	</div>
{:else}
	<div>
		{@render children()}
	</div>
{/if}

<style>
	#sidebar {
		margin: 0;
		max-width: 100%;
	}
	.hero {
		background-color: inherit;
	}
</style>
