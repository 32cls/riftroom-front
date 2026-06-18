<script lang="ts">
    import "./layout.css";
    import favicon from "$lib/assets/favicon.svg";

    let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>
<div class="justify-center items-center flex flex-col gap-12">
    <h1 class="text-primary-600 wire-one-regular text-8xl">Riftroom</h1>
    {@render children()}
</div>
