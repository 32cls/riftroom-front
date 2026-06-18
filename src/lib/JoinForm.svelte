<script lang="ts">
    import { goto } from "$app/navigation";
    import { Button, Input, Label } from "flowbite-svelte";

    let username = $state("");

    const submitForm = (e: SubmitEvent) => {
        e.preventDefault();
        const ws = new WebSocket(`ws://localhost:7878/join`);
        ws.onopen = () => {
            console.log("Connected!");
            ws.send(JSON.stringify({ username }));
        };
        goto("/home");
    };
</script>

<form class="flex flex-col gap-2" onsubmit={submitForm}>
    <Label for="username">Username:</Label>
    <Input type="text" id="username" required bind:value={username} />
    <Button type="submit" pill>Submit</Button>
</form>
