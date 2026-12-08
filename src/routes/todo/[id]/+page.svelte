<script lang="ts">
	import Input from '#lib/components/Input.svelte';
	import img from '#lib/assets/happyChungus.png';
	import { error } from '@sveltejs/kit';

	let { data } = $props();
	let { task } = data;

	let taskDescription = $state(task.task);
	let isChecked = $derived(task.done);

	async function editTask(e: any) {
		if (e.key === 'Enter') {
			let newTask = e.currentTarget.value;

			try {
				let res = await fetch(`/todo/${task._id['$oid']}`, {
					method: 'PATCH',
					headers: {
						'Content-Type': 'application/json'
					},
					body: JSON.stringify({ action: 'editTask', body: { task: newTask } })
				});

				if (res.ok) {
					taskDescription = newTask;
				} else {
					error(404, 'Not found');
				}
			} catch {
				error(404, 'Not found');
			}
		}
	}

	let isLoading = $state(false);

	async function completeTask(e: any) {
		let checked = e.currentTarget.checked;
		isLoading = true;

		try {
			let res = await fetch(`/todo/${task._id['$oid']}`, {
				method: 'PATCH',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({ action: 'toggleDone', body: { done: checked } })
			});

			if (res.ok) {
				isChecked = checked;
			} else {
				error(404, 'Not found');
			}
		} catch {
			error(404, 'Not found');
		}
		isLoading = false;
	}
</script>

<div>
	<div class="is-flex-grow-1" id="task-content">
		<h1 class="is-size-3 pb-6" id="description">Todo: {taskDescription}</h1>
	</div>

	<div class="container is-flex-column is-align-items-center">
		<div class="is-flex-grow-1">
			<label class="pl-3">
				<input type="checkbox" disabled={isLoading} checked={task.done} onchange={completeTask} />
				{#if isChecked}
                    Mark as incomplete
				{:else}
					Mark as complete
				{/if}
			</label>
			<p class="control has-icons-left has-icons-right">
				<Input value={taskDescription} onkeydown={editTask} placeholder="Edit task and enter"
				></Input>
				<span class="icon is-left">
					<i class="fa-solid fa-pen-to-square" style="color: rgb(54, 54, 54)"></i>
				</span>
			</p>
		</div>
		<div class="">
			<img class="image" src={img} alt="Happy Chungus" />
		</div>
	</div>
</div>

<style>
	#task-content {
		max-width: 100%;
	}

	#description {
		overflow-wrap: break-word;
	}
	img {
		max-width: 200px;
	}
</style>
