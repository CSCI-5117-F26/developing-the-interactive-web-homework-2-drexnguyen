<script>
	import Button from '#lib/components/Button.svelte';

	let { data } = $props();
	let { tasks } = data;
</script>

<div>
	<h1 class="is-size-2">todos</h1>
	<form method="POST" action="?create">
		<label>
			add todo:
			<input name="description" autocomplete="on" />
		</label>
	</form>

	<ul class="todos">
		{#each tasks as task}
			<li>
				<a href="/todos/{task._id['$oid']}">{task.task}</a>
			</li>
		{/each}
	</ul>
</div>
