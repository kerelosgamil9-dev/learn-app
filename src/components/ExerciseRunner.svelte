<script>
  import ExerciseCard from './ExerciseCard.svelte';

  let { exercises, index = $bindable(0), onfinish } = $props();

  let collected = [];

  function next(result) {
    collected = [...collected, result];
    if (index + 1 >= exercises.length) onfinish(collected);
    else index += 1;
  }
</script>

{#key index}
  <ExerciseCard ex={exercises[index]} isLast={index === exercises.length - 1} onnext={next} />
{/key}
