<script> 
    import { page } from '$app/state';
</script>

<h1 class="is-size-3"> {page.status} </h1>
<p class="pb-4"> {page.error.message}</p>
<a class="button" href="/todos">Return to home</a>