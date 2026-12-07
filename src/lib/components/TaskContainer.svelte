<script>
	let { children, checked, ...restProps } = $props();
</script>

<li class="my-2 p-4 is-flex is-align-items-center has-icons-right">
	<div class="is-flex-grow-1">
		<label class="checkbox is-flex">
			<input type="checkbox" {checked} /><a class="pl-3" {...restProps}>{@render children()}</a>
		</label>
	</div>
	<div>
		<form method="POST" action="?/delete_task">
			<input type="hidden" name="id"/>
			<button><i class="fa-solid fa-trash-can"></i></button>
		</form>
	</div>
</li>

<style>
	li {
		box-shadow: 0 0.1em rgb(239, 239, 239);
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
