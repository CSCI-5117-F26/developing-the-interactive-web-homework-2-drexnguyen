<script>
	import Checkbox from './Checkbox.svelte';
	let { children, ...restProps } = $props();
</script>

<li class="my-2 p-4 is-flex is-align-items-center has-icons-right">
	<div class="is-flex-grow-1">
		<Checkbox {...restProps}><a class="pl-3" {...restProps}>{@render children()}</a></Checkbox>
	</div>
	<div>
		<i class="fa-solid fa-trash-can"></i>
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

	i:hover{
		color: #b1a9a9;
	}
</style>
