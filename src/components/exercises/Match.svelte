<script>
  import { ar } from '../../lib/ar.js';

  let { ex, view, answer = $bindable(), locked, checked, reveal } = $props();

  let selectedLeft = $state(null);

  const correctMap = $derived(Object.fromEntries(ex.pairs.map((p) => [p.left, p.right])));

  function numberOfRight(right) {
    const left = Object.keys(answer).find((k) => answer[k] === right);
    return left ? view.lefts.indexOf(left) + 1 : 0;
  }

  function pickLeft(left) {
    if (locked) return;
    if (answer[left]) {
      const next = { ...answer };
      delete next[left];
      answer = next;
      selectedLeft = null;
    } else {
      selectedLeft = selectedLeft === left ? null : left;
    }
  }

  function pickRight(right) {
    if (locked) return;
    const owner = Object.keys(answer).find((k) => answer[k] === right);
    if (owner && !selectedLeft) {
      const next = { ...answer };
      delete next[owner];
      answer = next;
      return;
    }
    if (!selectedLeft) return;
    const next = { ...answer };
    if (owner) delete next[owner];
    next[selectedLeft] = right;
    answer = next;
    selectedLeft = null;
  }
</script>

<p class="hint">{ar.exercise.matchHint}</p>

<div class="match">
  <div class="col">
    {#each view.lefts as left, i (left)}
      <button
        type="button"
        class="cell"
        class:sel={selectedLeft === left}
        class:paired={Boolean(answer[left])}
        class:right={checked && answer[left] === correctMap[left]}
        class:wrong={checked && answer[left] && answer[left] !== correctMap[left]}
        disabled={locked}
        onclick={() => pickLeft(left)}
      >
        <span class="num">{i + 1}</span>
        <span>{left}</span>
      </button>
    {/each}
  </div>

  <div class="col">
    {#each view.rights as right (right)}
      {@const n = numberOfRight(right)}
      <button type="button" class="cell" class:paired={n > 0} disabled={locked} onclick={() => pickRight(right)}>
        {#if n > 0}<span class="num">{n}</span>{/if}
        <span>{right}</span>
      </button>
    {/each}
  </div>
</div>

{#if reveal}
  <h3 class="label">{ar.exercise.correctPairs}</h3>
  <ul class="pairs">
    {#each ex.pairs as p (p.left)}
      <li><strong>{p.left}</strong> ← {p.right}</li>
    {/each}
  </ul>
{/if}

<style>
  .hint {
    margin: 0;
    color: var(--muted);
    font-size: 0.9rem;
  }

  .match {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }

  .col {
    display: grid;
    align-content: start;
    gap: 10px;
  }

  .cell {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 64px;
    padding: 8px 10px;
    border: 2px solid var(--line);
    border-radius: 14px;
    background: var(--surface);
    color: var(--text);
    font: inherit;
    font-size: 0.9rem;
    line-height: 1.5;
    text-align: start;
    cursor: pointer;
  }

  .cell.paired {
    border-color: var(--primary);
  }

  .cell.sel {
    border-color: var(--primary);
    background: color-mix(in srgb, var(--primary) 18%, var(--surface));
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--primary) 25%, transparent);
  }

  .cell.right {
    border-color: var(--success);
    background: color-mix(in srgb, var(--success) 16%, var(--surface));
  }

  .cell.wrong {
    border-color: var(--danger);
    background: color-mix(in srgb, var(--danger) 14%, var(--surface));
  }

  .cell:disabled {
    cursor: default;
  }

  .cell:focus-visible {
    outline: 3px solid var(--primary);
    outline-offset: 2px;
  }

  .num {
    flex: none;
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    border-radius: 50%;
    background: var(--primary);
    color: var(--on-primary);
    font-size: 0.8rem;
    font-weight: 700;
  }

  .label {
    margin: 8px 0 0;
    font-size: 0.9rem;
    font-weight: 700;
  }

  .pairs {
    margin: 0;
    padding-inline-start: 1.2rem;
    line-height: 1.9;
  }
</style>
