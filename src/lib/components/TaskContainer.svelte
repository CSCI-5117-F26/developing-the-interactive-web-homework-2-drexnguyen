<script lang="ts">
	import { page } from '$app/state';
	import { error } from '@sveltejs/kit';
	let currentPath = $derived(`/${page.url.pathname.split('/')[1]}`);

	let { task, updateTodos } = $props(); 
	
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
				body: JSON.stringify({ action:"toggleDone", body: { done: checked } })
			});

			if (res.ok) {
				updateTodos(task._id['$oid']);
			} else {
				error(404, 'Not found');
			}
		} catch {
			error(404, 'Not found');
		}
		isLoading = false;
	}
</script>

<li class="my-2 p-4 is-flex is-align-items-center has-icons-right">
	<div id="task-content" class="is-flex-grow-1 pr-4">
		<label class="checkbox is-flex">
			<input type="checkbox" disabled={isLoading} checked={task.done} onchange={completeTask} /><a id="task-desc"
				class="pl-3"
				href={`/todo/${task._id['$oid']}`}>{task.task}</a
			>
		</label>
	</div>
	<div>
		<form method="POST" action={currentPath + `?/delete_task`}>
			<input type="hidden" name="id" value={task._id['$oid']} />
			<button><i class="fa-solid fa-trash-can"></i></button>
		</form>
	</div>
</li>

<style>
	#task-desc {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		display: inline-block;
		max-width: 100%;
	}
	#task-content {
		width: 90%; 
	}
	li {
		box-shadow: 0 0.1em rgb(239, 239, 239);
		max-width: 100%;
	}
	a,
	a:visited {
		color: rgb(54, 54, 54);
	}

	i {
		cursor: pointer;
		color: rgb(54, 54, 54);
	}

	i:hover {
		color: #b1a9a9;
	}
</style>
