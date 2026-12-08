<script lang="ts">
	import Input from '#lib/components/Input.svelte';
	import TaskContainer from '#lib/components/TaskContainer.svelte';
	let { data } = $props();
	let { tasks }  = $derived(data);

	async function updateTodos(id: string){
		tasks = tasks.filter((task) => task._id['$oid'] !== id);
	}
</script>

<div>
	<h1 class="is-size-2">todos</h1>
	<ul class="todos">
		{#each tasks as task (task._id['$oid'])}
			<TaskContainer {updateTodos} {task}></TaskContainer>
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
