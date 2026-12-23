<script>
  import { ar } from '../../lib/ar.js';

  let { ex, view, answer = $bindable(), locked, checked, reveal } = $props();

  const remaining = $derived(view.items.filter((item) => !answer.includes(item)));

  function add(item) {
    if (!locked) answer = [...answer, item];
  }

  function remove(item) {
    if (!locked) answer = answer.filter((x) => x !== item);
  }
</script>

<p class="hint">{ar.exercise.orderHint}</p>

<h3 class="label">{ar.exercise.yourOrder}</h3>
<ol class="chosen">
  {#each answer as item, i (item)}
    <li>
      <button
        type="button"
        class="chip"
        class:right={checked && ex.items[i] === item}
        class:wrong={checked && ex.items[i] !== item}
        disabled={locked}
        onclick={() => remove(item)}
      >
        <span class="num">{i + 1}</span>{item}
      </button>
    </li>
  {/each}
  {#if answer.length === 0}
    <li class="empty">…</li>
  {/if}
</ol>

{#if remaining.length > 0}
  <h3 class="label">{ar.exercise.available}</h3>
  <div class="pool">
    {#each remaining as item (item)}
      <button type="button" class="chip free" disabled={locked} onclick={() => add(item)}>{item}</button>
    {/each}
  </div>
{/if}

{#if reveal}
  <h3 class="label">{ar.exercise.correctOrder}</h3>
  <ol class="chosen">
    {#each ex.items as item, i (item)}
      <li><span class="chip right static"><span class="num">{i + 1}</span>{item}</span></li>
    {/each}
  </ol>
{/if}

<style>
  .hint {
    margin: 0;
    color: var(--muted);
    font-size: 0.9rem;
  }

  .label {
    margin: 6px 0 0;
    font-size: 0.9rem;
    font-weight: 700;
  }

  .chosen {
    display: grid;
    gap: 8px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .empty {
    padding: 12px;
    border: 2px dashed var(--line);
    border-radius: 14px;
    color: var(--muted);
    text-align: center;
  }

  .pool {
    display: grid;
    gap: 8px;
  }

  .chip {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    min-height: 52px;
    padding: 10px 14px;
    border: 2px solid var(--line);
    border-radius: 14px;
    background: var(--surface);
    color: var(--text);
    font: inherit;
    line-height: 1.6;
    text-align: start;
    cursor: pointer;
  }

  .chip.free {
    border-style: dashed;
  }

  .chip.static {
    cursor: default;
  }

  .chip.right {
    border-color: var(--success);
    background: color-mix(in srgb, var(--success) 16%, var(--surface));
  }

  .chip.wrong {
    border-color: var(--danger);
    background: color-mix(in srgb, var(--danger) 14%, var(--surface));
  }

  .chip:disabled {
    cursor: default;
  }

  .chip:focus-visible {
    outline: 3px solid var(--primary);
    outline-offset: 2px;
  }

  .num {
    flex: none;
    display: grid;
    place-items: center;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background: var(--primary);
    color: var(--on-primary);
    font-size: 0.85rem;
    font-weight: 700;
  }
</style>
