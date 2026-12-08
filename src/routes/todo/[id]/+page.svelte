<script>
    let { data } = $props();
    let { task } = data; 
    console.log(task);
</script>

<h1 class="is-size-2"> {task.task}</h1>
<div> {task.description}</div>

