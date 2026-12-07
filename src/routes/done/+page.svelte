<script>
	import Button from '#lib/components/Button.svelte';
	import TaskContainer from '#lib/components/TaskContainer.svelte';

	let { data } = $props();
	let { completed } = data;
</script>

<div class="container">
	<ul class="done">
		{#each completed as task}
			<TaskContainer style="text-decoration: line-through" checked=true href="/todos/{task._id['$oid']}">{task.task}</TaskContainer>
		{/each}
	</ul>
</div>
