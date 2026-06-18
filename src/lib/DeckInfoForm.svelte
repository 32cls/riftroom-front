<script lang="ts">
    import { Button, Input, Label, Select, Toggle } from "flowbite-svelte";
    import type { Legend, Option } from "./types";
    import { goto } from "$app/navigation";

    let { legends } = $props();

    let selectableLegends = $derived(
        legends.map((legend: Legend) => ({
            name: legend.name,
            value: legend.name.toLowerCase(),
        })),
    );

    const platforms: Option[] = [
        { value: "tcga", name: "TCG Arena" },
        { value: "riftatlas", name: "Rift Atlas" },
    ];

    let selectedLegendString = $state("");
    let selectedLegend = $derived(
        legends.find(
            (legend: Legend) =>
                legend.name.toLowerCase() === selectedLegendString,
        ),
    );

    let selectedPlatform = $state("");

    const submitForm = (e: SubmitEvent) => {
        e.preventDefault();
        const ws = new WebSocket(`ws://localhost:7878/join`);
        ws.onopen = () => {
            console.log("Connected!");
        };
        goto("/play");
    };
</script>

<div class="flex">
    <form class="flex flex-col gap-2">
        <Label for="legends">Choose your legend:</Label>
        <Select
            name="legends"
            items={selectableLegends}
            bind:value={selectedLegendString}
            required
        />
        <Label for="platform">Your platform (optional)</Label>
        <Select
            name="platform"
            items={platforms}
            bind:value={selectedPlatform}
        />
        {#if selectedPlatform}
            <Label for="platform-code">Your platform code</Label>
            <Input
                name="platform-code"
                type="text"
                placeholder={selectedPlatform === platforms[0].value
                    ? "TCGA-xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxxx"
                    : ""}
            ></Input>
        {/if}
        <Label for="ready">Ready?</Label>
        <Toggle checked={true} />
        <Button pill>Queue up</Button>
    </form>
    {#if selectedLegendString !== ""}
        <img
            src={selectedLegend.image}
            alt={selectedLegend.name + "'s card artwork"}
        />
    {/if}
</div>
