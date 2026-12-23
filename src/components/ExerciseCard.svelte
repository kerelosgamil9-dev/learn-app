<script>
  import Mcq from './exercises/Mcq.svelte';
  import Order from './exercises/Order.svelte';
  import Match from './exercises/Match.svelte';
  import { prepare, emptyAnswer, isComplete, isCorrect } from '../lib/exercises.js';
  import { inline } from '../lib/text.js';
  import { ar } from '../lib/ar.js';

  let { ex, isLast, onnext } = $props();

  // One card = one question. The runner creates a fresh card for every question.
  const view = prepare(ex);
  const hints = ex.hints ?? [];

  let answer = $state(emptyAnswer(ex));
  let attempts = $state(0);
  let status = $state('answering'); // answering | correct | revealed
  let lastWrong = $state(false);
  let hintsShown = $state(0);

  const complete = $derived(isComplete(ex, answer));
  const checked = $derived(status !== 'answering');
  const reveal = $derived(status === 'revealed');

  function check() {
    if (isCorrect(ex, answer)) {
      status = 'correct';
      lastWrong = false;
    } else if (attempts === 0) {
      // First mistake: no punishment. Show a hint and let the learner try again.
      attempts = 1;
      lastWrong = true;
      if (hints.length > 0 && hintsShown < 1) hintsShown = 1;
      answer = emptyAnswer(ex);
    } else {
      // Second mistake: show the right answer and the explanation.
      attempts = 2;
      status = 'revealed';
      lastWrong = false;
    }
  }

  function moreHint() {
    if (hintsShown < hints.length) hintsShown += 1;
  }

  function next() {
    onnext({
      id: ex.id,
      concept: ex.concept,
      firstTry: status === 'correct' && attempts === 0,
      solved: status === 'correct'
    });
  }
</script>

<div class="player-content">
  <div class="player-article">
    {#if ex.context}
      <div class="situation"><strong>{ar.exercise.situation}:</strong> {@html inline(ex.context)}</div>
    {/if}
    {#if ex.code}
      <pre class="code" dir="ltr"><code>{ex.code}</code></pre>
    {/if}

    <h2 class="prompt">{@html inline(ex.prompt)}</h2>

    {#if ex.type === 'order'}
      <Order {ex} {view} bind:answer locked={checked} {checked} {reveal} />
    {:else if ex.type === 'match'}
      <Match {ex} {view} bind:answer locked={checked} {checked} {reveal} />
    {:else}
      <Mcq {ex} {view} bind:answer locked={checked} {checked} {reveal} />
    {/if}

    {#each hints.slice(0, hintsShown) as hint, i (i)}
      <div class="fb note"><strong>{ar.exercise.hintLabel}</strong> {@html inline(hint)}</div>
    {/each}

    {#if lastWrong && status === 'answering'}
      <div class="fb bad"><strong>{ar.exercise.wrong}</strong> {ar.exercise.wrongTryAgain}</div>
    {/if}

    {#if status === 'correct'}
      <div class="fb ok">
        <strong>{attempts === 0 ? ar.exercise.firstTry : ar.exercise.correctLater}</strong>
        <div><strong>{ar.exercise.explain}</strong> {@html inline(ex.explain)}</div>
      </div>
    {:else if status === 'revealed'}
      <div class="fb bad">
        <strong>{ar.exercise.revealed}</strong>
        <div><strong>{ar.exercise.explain}</strong> {@html inline(ex.explain)}</div>
      </div>
    {/if}
  </div>
</div>

<footer class="player-bar">
  <div class="player-actions">
    {#if status === 'answering'}
      {#if hintsShown < hints.length}
        <button type="button" class="btn secondary" onclick={moreHint}>{ar.exercise.hint}</button>
      {/if}
      <button type="button" class="btn primary" disabled={!complete} onclick={check}>{ar.exercise.check}</button>
    {:else}
      <button type="button" class="btn primary" onclick={next}>
        {isLast ? ar.exercise.showResult : ar.exercise.next}
      </button>
    {/if}
  </div>
</footer>

<style>
  .prompt {
    margin: 0;
    font-size: 1.25rem;
    line-height: 1.6;
  }

  .situation {
    padding: 12px 16px;
    border-radius: 12px;
    background: var(--surface-2);
    line-height: 1.9;
  }

  .code {
    margin: 0;
    padding: 14px 16px;
    overflow-x: auto;
    border-radius: 14px;
    background: var(--code-bg);
    color: var(--code-text);
    font-family: var(--font-code);
    font-size: 0.95rem;
    line-height: 1.7;
    text-align: left;
  }
</style>
