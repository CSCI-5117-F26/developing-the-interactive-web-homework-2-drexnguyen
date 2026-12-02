<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import Navbar from './Navbar.svelte';
	import Button from '#lib/components/Button.svelte';
	import '@fortawesome/fontawesome-free/css/all.min.css';


	let { data, children }: LayoutProps = $props();
	let { tasks } = data;
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<Navbar></Navbar>

{#if !data.session}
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
	{@render children()}
{/if}

<style>
	#sidebar {
		margin: 0;
		max-width: 100%;
	}
</style>
