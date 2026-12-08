<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import Navbar from './Navbar.svelte';
	import '@fortawesome/fontawesome-free/css/all.min.css';
	import { authClient } from '#lib/auth.client.ts';
	import { goto } from '$app/navigation';

	let { data, children }: LayoutProps = $props();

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
					<button class="button is-primary" onclick={logout}>Logout</button>
				</div>
			</div>
		</div>
	{/if}
</Navbar>

{#if data.session}
	<div id="sidebar" class="columns">
		<aside class="menu column is-one-quarter pr-4">
			<ul class="menu-list">
				<li><a href="/todos">tasks</a></li>
				<li><a href="/done">done</a></li>
			</ul>
		</aside>
		<div id="page-contents" class="column auto px-4 pb-4">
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

	#page-contents {
		overflow:auto;
		overflow-wrap: break-word;
	}
</style>
