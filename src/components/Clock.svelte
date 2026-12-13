<script lang="ts">
  import { onMount } from "svelte";

  let time = $state("");

  onMount(() => {
    const tick = () => (time = new Date().toLocaleTimeString("en-GB"));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  });
</script>

<p class="text-right text-xl tabular-nums sm:text-left">{time}</p>
