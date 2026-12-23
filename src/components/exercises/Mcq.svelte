<script>
  let { ex, view, answer = $bindable(), locked, checked, reveal } = $props();

  const correctId = $derived(ex.type === 'truefalse' ? String(ex.answer) : ex.answer);
</script>

<div class="options" class:tf={ex.type === 'truefalse'} role="radiogroup">
  {#each view.options as opt (opt.id)}
    <button
      type="button"
      role="radio"
      aria-checked={answer === opt.id}
      class="opt"
      class:selected={answer === opt.id}
      class:right={(checked && answer === opt.id && opt.id === correctId) || (reveal && opt.id === correctId)}
      class:wrong={checked && answer === opt.id && opt.id !== correctId}
      disabled={locked}
      onclick={() => (answer = opt.id)}
    >
      {opt.text}
    </button>
  {/each}
</div>

<style>
  .options {
    display: grid;
    gap: 10px;
  }

  .options.tf {
    grid-template-columns: 1fr 1fr;
  }

  .opt {
    min-height: 56px;
    padding: 12px 16px;
    border: 2px solid var(--line);
    border-radius: 14px;
    background: var(--surface);
    color: var(--text);
    font: inherit;
    line-height: 1.6;
    text-align: start;
    cursor: pointer;
  }

  .tf .opt {
    text-align: center;
    font-weight: 700;
  }

  .opt.selected {
    border-color: var(--primary);
    background: color-mix(in srgb, var(--primary) 14%, var(--surface));
  }

  .opt.right {
    border-color: var(--success);
    background: color-mix(in srgb, var(--success) 18%, var(--surface));
  }

  .opt.wrong {
    border-color: var(--danger);
    background: color-mix(in srgb, var(--danger) 16%, var(--surface));
  }

  .opt:disabled {
    cursor: default;
  }

  .opt:focus-visible {
    outline: 3px solid var(--primary);
    outline-offset: 2px;
  }
</style>
