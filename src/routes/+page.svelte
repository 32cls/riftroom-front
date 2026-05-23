<script lang="ts">
    import DeckInfo from "$lib/DeckInfo.svelte";
    import JoinForm from "$lib/JoinForm.svelte";
    import type { PageProps } from "./$types";

    let { data }: PageProps = $props();
    const legends = data.legends;
</script>

<h1 class="text-red-500">Riftroom</h1>

<JoinForm />
<DeckInfo {legends}></DeckInfo>
