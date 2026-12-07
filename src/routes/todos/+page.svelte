<script>
	import Button from '#lib/components/Button.svelte';
	import Input from '#lib/components/Input.svelte';
	import TaskContainer from '#lib/components/TaskContainer.svelte';

	let { data } = $props();
	let { tasks } = data;
</script>

<div>
	<h1 class="is-size-2">todos</h1>
	<ul class="todos" style="overflow:hidden; white-space: no-wrap;  text-overflow: ellipsis;">
		{#each tasks as task}
			<TaskContainer>{task.task}</TaskContainer>
			<!-- <li
				class="my-2 p-4 is-flex is-align-items-center has-icons-right"
				style="white-space: no-wrap; overflow:hidden; text-overflow: ellipsis;"
			>
				<div
					class="is-flex-grow-1 mr-6"
					style="white-space: no-wrap; overflow:hidden; text-overflow: ellipsis;"
				
				</div>
				
			</li> -->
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
