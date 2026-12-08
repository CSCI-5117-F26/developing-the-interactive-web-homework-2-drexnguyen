<script lang="ts">
	import TasksList from '#lib/components/TasksList.svelte';
	import img from '#lib/assets/hydrate.png';

	let { data } = $props();
	let { completed } = $derived(data);

</script>

{#if completed.length != 0}
	<TasksList header="done" tasks={completed}>
		<img src={img} alt="John the man and John the dog want you to hydrate" /></TasksList
	>
{:else}
	<p class="has-text-centered pt-6">
		You haven't completed anything yet! Go lock in, the Johns believe in you.
	</p>
	<img src={img} alt="John the man and John the dog want you to hydrate" />
{/if}
