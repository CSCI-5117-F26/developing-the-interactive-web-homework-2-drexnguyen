<script>
	import Button from '#lib/components/Button.svelte';
	import TaskContainer from '#lib/components/TaskContainer.svelte';
	import img from '#lib/assets/hydrate.png';

	let { data } = $props();
	let { completed } = data;
</script>

<div class="container">
	<h1 class="is-size-2">done</h1>
	<ul class="done">
		{#if completed}
			{#each completed as task}
				<TaskContainer
					checked={task.done}
					href="/todos/{task._id['$oid']}">{task.task}</TaskContainer
				>
			{/each}
		{:else}
			<p class="has-text-centered pt-6">
				You haven't completed anything yet! Go lock in, the Johns believe in you.
			</p>
		{/if}
		<img src={img} alt="John the man and John the dog want you to hydrate" />
	</ul>
</div>
