<script lang="ts">
	import TasksList from '#lib/components/TasksList.svelte';
	import Input from '#lib/components/Input.svelte';

	let { data } = $props();
	let { tasks } = $derived(data);
</script>

<TasksList header="todos" {tasks}>
	<form method="POST" action='?/add_task'>
		<p class="control has-icons-left has-icons-right">
			<Input name="task" placeholder="Add todo"></Input>
			<span class="icon is-left">
				<i class="fa-solid fa-circle-plus" style="color: rgb(54, 54, 54)"></i>
			</span>
		</p>
	</form>
</TasksList>
