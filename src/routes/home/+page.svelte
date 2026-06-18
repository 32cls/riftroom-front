<script lang="ts">
    import DeckInfoForm from "$lib/DeckInfoForm.svelte";
    import type { PageProps } from "./$types";

    let { data }: PageProps = $props();
</script>

<DeckInfoForm legends={data.legends}></DeckInfoForm>
