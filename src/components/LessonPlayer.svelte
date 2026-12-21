<script>
  import Blocks from './Blocks.svelte';
  import { getLesson } from '../lib/content.js';
  import { ar } from '../lib/ar.js';
  import { icons } from '../lib/icons.js';
  import { inline, stepsLeft } from '../lib/text.js';

  let { lessonId, onexit } = $props();

  const lesson = $derived(getLesson(lessonId));
  const total = $derived(lesson ? lesson.steps.length : 0);

  let index = $state(0);
  let finished = $state(false);
  let scroller = $state(null);

  const step = $derived(lesson ? lesson.steps[index] : null);
  const percent = $derived(total ? Math.round(((finished ? total : index + 1) / total) * 100) : 0);
  const isLast = $derived(index === total - 1);

  const note = $derived.by(() => {
    if (finished || !lesson) return '';
    if (isLast) return ar.lesson.lastStep;
    if (index === 0) return ar.lesson.start;
    if (index === Math.floor(total / 2)) return ar.lesson.halfway;
    return stepsLeft(total - index - 1);
  });

  // Go back to the top of the page whenever the step changes.
  $effect(() => {
    void index;
    void finished;
    if (scroller) scroller.scrollTo({ top: 0 });
  });

  function next() {
    if (isLast) finished = true;
    else index += 1;
  }

  function back() {
    if (finished) finished = false;
    else if (index > 0) index -= 1;
  }
</script>

<div class="player">
  <header class="top">
    <button type="button" class="close" aria-label={ar.lesson.close} onclick={onexit}>
      {@html icons.close}
    </button>
    <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow={percent}>
      <span style="width: {percent}%"></span>
    </div>
    <span class="count" aria-live="polite">{finished ? total : index + 1} / {total}</span>
  </header>

  {#if !lesson}
    <div class="content">
      <article>
        <p>{ar.lesson.missing}</p>
      </article>
    </div>
    <footer class="bar">
      <div class="actions">
        <button type="button" class="btn primary" onclick={onexit}>{ar.lesson.backToPath}</button>
      </div>
    </footer>
  {:else}
    <div class="content" bind:this={scroller}>
      {#key `${index}-${finished}`}
        {#if !finished}
          <article>
            <span class="kind">{ar.kinds[step.kind]}</span>
            <h2>{step.title}</h2>
            <Blocks blocks={step.blocks} />
            {#if step.deeper}
              <details class="deeper">
                <summary>{ar.lesson.deeper}</summary>
                <Blocks blocks={step.deeper} />
              </details>
            {/if}
          </article>
        {:else}
          <article>
            <span class="kind">{ar.lesson.doneKind}</span>
            <h2>{ar.lesson.doneTitle}</h2>
            <p>{ar.lesson.doneBody}</p>
            <ul class="goals">
              {#each lesson.objectives as goal, i (i)}
                <li>{@html inline(goal)}</li>
              {/each}
            </ul>
          </article>
        {/if}
      {/key}
    </div>

    <footer class="bar">
      {#if note}
        <p class="note">{note}</p>
      {/if}
      <div class="actions">
        {#if finished}
          <button type="button" class="btn secondary" onclick={back}>{ar.lesson.back}</button>
          <button type="button" class="btn primary" onclick={onexit}>{ar.lesson.backToPath}</button>
        {:else}
          <button type="button" class="btn secondary" disabled={index === 0} onclick={back}>{ar.lesson.back}</button>
          <button type="button" class="btn primary" onclick={next}>
            {isLast ? ar.lesson.finish : ar.lesson.next}
          </button>
        {/if}
      </div>
    </footer>
  {/if}
</div>

<style>
  .player {
    display: flex;
    flex-direction: column;
    height: 100%;
    background: var(--bg);
  }

  .top {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 16px;
    padding-top: calc(10px + var(--safe-area-inset-top, env(safe-area-inset-top, 0px)));
  }

  .close {
    flex: none;
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border: 0;
    border-radius: 12px;
    background: transparent;
    color: var(--muted);
    cursor: pointer;
  }

  .close :global(svg) {
    width: 24px;
    height: 24px;
  }

  .progress {
    flex: 1;
    height: 10px;
    overflow: hidden;
    border-radius: 999px;
    background: var(--surface-2);
  }

  .progress span {
    display: block;
    height: 100%;
    border-radius: 999px;
    background: var(--primary);
    transition: width 0.3s ease;
  }

  .count {
    flex: none;
    min-width: 3.4rem;
    color: var(--muted);
    font-size: 0.85rem;
    text-align: center;
    direction: ltr;
  }

  .content {
    flex: 1;
    overflow-y: auto;
    padding: 12px 20px 28px;
  }

  article {
    display: grid;
    gap: 14px;
    max-width: 640px;
    margin-inline: auto;
  }

  article p {
    margin: 0;
    line-height: 1.95;
  }

  .kind {
    justify-self: start;
    padding: 0 12px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--primary) 16%, var(--surface));
    color: var(--primary);
    font-size: 0.8rem;
    font-weight: 700;
  }

  h2 {
    margin: 0;
    font-size: 1.4rem;
    line-height: 1.5;
  }

  .goals {
    margin: 0;
    padding-inline-start: 1.3rem;
  }

  .goals li {
    line-height: 1.9;
  }

  .deeper {
    padding: 2px 14px 12px;
    border: 1px solid var(--line);
    border-radius: 14px;
    background: var(--surface);
  }

  summary {
    display: flex;
    align-items: center;
    min-height: 44px;
    color: var(--primary);
    font-weight: 700;
    list-style: none;
    cursor: pointer;
  }

  summary::-webkit-details-marker {
    display: none;
  }

  summary::after {
    content: '+';
    margin-inline-start: auto;
    font-size: 1.5rem;
    line-height: 1;
  }

  .deeper[open] summary {
    margin-bottom: 6px;
  }

  .deeper[open] summary::after {
    content: '−';
  }

  .bar {
    display: grid;
    gap: 8px;
    padding: 10px 16px;
    padding-bottom: calc(12px + var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px)));
    border-top: 1px solid var(--line);
    background: var(--surface);
  }

  .note {
    margin: 0;
    color: var(--muted);
    font-size: 0.9rem;
    text-align: center;
  }

  .actions {
    display: flex;
    gap: 10px;
    width: 100%;
    max-width: 640px;
    margin-inline: auto;
  }

  .btn {
    flex: 1;
    min-height: 50px;
    border: 1.5px solid var(--primary);
    border-radius: 14px;
    font: inherit;
    font-weight: 700;
    cursor: pointer;
  }

  .btn.primary {
    background: var(--primary);
    color: var(--on-primary);
  }

  .btn.secondary {
    background: transparent;
    color: var(--primary);
  }

  .btn:disabled {
    opacity: 0.4;
    cursor: default;
  }

  .btn:focus-visible,
  .close:focus-visible,
  summary:focus-visible {
    outline: 3px solid var(--primary);
    outline-offset: 2px;
  }
</style>
