<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import Navbar from './Navbar.svelte';
	import Button from '#lib/components/Button.svelte';
	import '@fortawesome/fontawesome-free/css/all.min.css';
	import { authClient } from '#lib/auth.client.ts';
	import { router } from 'better-auth/api';

	let { data, children }: LayoutProps = $props();
	let { tasks } = data;

	async function signOut() {
		const res = await authClient.signOut({
			fetchOptions: {
				onSuccess: () => {
					router.push('/login');
				}
			}
		});
	}
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<section class="hero is-info is-fullheight-with-navbar">
	<div class="hero-head">
		<Navbar>
			{#if data.session}
				<div class="navbar-menu">
					<div class="navbar-end">
						<div class="navbar-item">
							<button onclick={signOut}>Signup</button>
						</div>
					</div>
				</div>
			{/if}
		</Navbar>
	</div>
	{#if data.session}
		<div id="sidebar" class="columns">
			<aside class="menu column is-one-quarter" data-sveltekit-reload>
				<ul class="menu-list">
					<li>
						<a href="/todos">tasks</a>
						<ul>
							{#each tasks as task}
								<li>
									<a href="/todos/{task._id['$oid']}">{task.task}</a>
								</li>
							{/each}
						</ul>
					</li>
					<li><a href="/done">done</a></li>
				</ul>
			</aside>
			<div class="column is-three-quarters" id="page-contents">
				{@render children()}
			</div>
		</div>
	{:else}
		<div class="hero-body">
			{@render children()}
		</div>
	{/if}
</section>

<style>
	#sidebar {
		margin: 0;
		max-width: 100%;
	}
	.hero {
		background-color: inherit;
	}
</style>
