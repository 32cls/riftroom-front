<script lang="ts">
    import { Button, Label, Select, Toggle } from "flowbite-svelte";
    let { legends } = $props();
    const playstyles = [
        { value: "aggro", name: "Aggro" },
        { value: "control", name: "Control" },
        { value: "midrange", name: "Midrange" },
        { value: "discard", name: "Discard" },
        { value: "aurora", name: "Aurora" },
        { value: "hook", name: "Hook" },
    ];
</script>

<form>
    <Label for="legends">Choose your legend:</Label>
    <Select name="legends" items={legends} />
    <Label for="playstyle">Your playstyle (optional)</Label>
    <Select name="playstyle" items={playstyles} />
    <Label for="ready">Ready?</Label>
    <Toggle checked={true} />
    <Button>Queue up</Button>
</form>
