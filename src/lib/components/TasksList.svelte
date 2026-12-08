<script lang="ts">
	import TaskContainer from '#lib/components/TaskContainer.svelte';
	
	let { children, tasks, header } = $props();

	async function updateTodos(id: string) {
		tasks = tasks.filter((task) => task._id['$oid'] !== id);
	}
</script>

<div>
	<h1 class="is-size-2">{header}</h1>
	<ul class="todos">
		{#each tasks as task (task._id['$oid'])}
			<TaskContainer {updateTodos} {task}></TaskContainer>
		{/each}
	</ul>
	{@render children()}
</div>
