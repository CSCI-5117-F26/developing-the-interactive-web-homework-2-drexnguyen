<script>
	import Button from '#lib/components/Button.svelte';
	import Input from '#lib/components/Input.svelte';
	import TaskContainer from '#lib/components/TaskContainer.svelte';

	let { data } = $props();
	let { tasks } = data;

	async function deleteTask(task) {
		let result = await fetch(`/todos`, {
			method: 'DELETE',
			headers:{'Content-Type': 'application/json'},
            body:JSON.stringify({task: task}),
		})
		if (result.ok) {
			return {
				success: true,
				id: task._id['$oid'],
			}
		}
		else {
			return {
				success: false,
				task: task};
		}
	}

</script>

<div>
	<h1 class="is-size-2">todos</h1>
	<ul class="todos">
		{#each tasks as task}
			<TaskContainer href="/todos/{task._id['$oid']}">{task.task}</TaskContainer>
		{/each}
	</ul>
	<form method="POST" action="?/add_task">
		<p class="control has-icons-left has-icons-right">
			<Input name="task" placeholder="Add todo"></Input>
			<span class="icon is-left">
				<i class="fa-solid fa-circle-plus" style="color: rgb(54, 54, 54)"></i>
			</span>
		</p>
	</form>
</div>
