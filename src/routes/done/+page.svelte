<script lang="ts">
	import TaskContainer from '#lib/components/TaskContainer.svelte';
	import img from '#lib/assets/hydrate.png';

	let { data } = $props();
	let { completed } = $derived(data);

	async function updateTodos(id: string) {
		completed = completed.filter((task) => task._id['$oid'] !== id);
	}
</script>

<div class="container">
	<h1 class="is-size-2">done</h1>
	<ul class="done">
		{#if completed}
			{#each completed as task (task._id['$oid'])}
				<TaskContainer {updateTodos} {task}></TaskContainer>
			{/each}
		{:else}
			<p class="has-text-centered pt-6">
				You haven't completed anything yet! Go lock in, the Johns believe in you.
			</p>
		{/if}
		<img src={img} alt="John the man and John the dog want you to hydrate" />
	</ul>
</div>
