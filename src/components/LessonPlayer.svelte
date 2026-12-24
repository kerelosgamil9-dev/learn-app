<script>
  import Blocks from './Blocks.svelte';
  import ExerciseRunner from './ExerciseRunner.svelte';
  import { getLesson } from '../lib/content.js';
  import { markDone } from '../lib/progress.svelte.js';
  import { ar, scoreText } from '../lib/ar.js';
  import { icons } from '../lib/icons.js';
  import { inline, stepsLeft } from '../lib/text.js';

  let { lessonId, onexit } = $props();

  const lesson = $derived(getLesson(lessonId));
  const total = $derived(lesson ? lesson.steps.length : 0);
  // Questions that belong to the lesson itself (ids starting with e). Review questions (r) come later.
  const questions = $derived(lesson ? lesson.exercises.filter((e) => /^e/.test(e.id)) : []);

  let phase = $state('steps'); // steps | exercises | result
  let index = $state(0);
  let exIndex = $state(0);
  let results = $state([]);
  let scroller = $state(null);

  const step = $derived(lesson ? lesson.steps[index] : null);
  const isLast = $derived(index === total - 1);

  const percent = $derived.by(() => {
    if (!lesson) return 0;
    if (phase === 'steps') return Math.round(((index + 1) / total) * 100);
    if (phase === 'exercises') return Math.round(((exIndex + 1) / questions.length) * 100);
    return 100;
  });

  const countText = $derived.by(() => {
    if (phase === 'steps') return `${index + 1} / ${total}`;
    if (phase === 'exercises') return `${exIndex + 1} / ${questions.length}`;
    return '';
  });

  const phaseLabel = $derived(
    phase === 'steps' ? ar.lesson.phaseSteps : phase === 'exercises' ? ar.lesson.phaseQuestions : ar.lesson.phaseResult
  );

  const note = $derived.by(() => {
    if (phase !== 'steps' || !lesson) return '';
    if (isLast) return ar.lesson.lastStep;
    if (index === 0) return ar.lesson.start;
    if (index === Math.floor(total / 2)) return ar.lesson.halfway;
    return stepsLeft(total - index - 1);
  });

  const firstTryCount = $derived(results.filter((r) => r.firstTry).length);

  const scoreMessage = $derived.by(() => {
    if (results.length === 0) return '';
    const ratio = firstTryCount / results.length;
    if (ratio === 1) return ar.result.scoreAll;
    if (ratio >= 0.5) return ar.result.scoreMost;
    return ar.result.scoreFew;
  });

  const conceptRows = $derived(
    lesson
      ? lesson.concepts.map((c) => {
          const items = results.filter((r) => r.concept === c.id);
          return { id: c.id, title: c.title, good: items.length > 0 && items.every((r) => r.firstTry) };
        })
      : []
  );

  // Go back to the top of the page whenever the step or the phase changes.
  $effect(() => {
    void index;
    void phase;
    if (scroller) scroller.scrollTo({ top: 0 });
  });

  function next() {
    if (isLast) phase = questions.length > 0 ? 'exercises' : 'result';
    else index += 1;
  }

  function back() {
    if (index > 0) index -= 1;
  }

  function onFinish(res) {
    results = res;
    phase = 'result';
  }

  async function finish() {
    const summary = {
      firstTry: firstTryCount,
      total: results.length,
      concepts: Object.fromEntries(conceptRows.map((c) => [c.id, c.good]))
    };
    await markDone(lessonId, summary);
    onexit();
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
    <span class="phase">{phaseLabel}</span>
    <span class="count" aria-live="polite">{countText}</span>
  </header>

  {#if !lesson}
    <div class="player-content">
      <div class="player-article"><p>{ar.lesson.missing}</p></div>
    </div>
    <footer class="player-bar">
      <div class="player-actions">
        <button type="button" class="btn primary" onclick={onexit}>{ar.lesson.backToPath}</button>
      </div>
    </footer>
  {:else if phase === 'exercises'}
    <ExerciseRunner exercises={questions} bind:index={exIndex} onfinish={onFinish} />
  {:else}
    <div class="player-content" bind:this={scroller}>
      {#key `${phase}-${index}`}
        {#if phase === 'steps'}
          <article class="player-article">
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
          <article class="player-article">
            <span class="kind">{ar.result.kind}</span>
            <h2>{ar.result.title}</h2>
            <div class="score">
              <strong>{firstTryCount} / {results.length}</strong>
              <span>{scoreText(firstTryCount, results.length)}</span>
            </div>
            <p>{scoreMessage}</p>

            <h3>{ar.result.concepts}</h3>
            <ul class="concepts">
              {#each conceptRows as c (c.id)}
                <li><span class="tag" class:good={c.good}>{c.good ? ar.result.conceptGood : ar.result.conceptReview}</span> {c.title}</li>
              {/each}
            </ul>

            {#if lesson.tryIt}
              <section class="tryit">
                <span class="kind">{ar.result.tryIt}</span>
                <h3>{lesson.tryIt.title}</h3>
                <p>{@html inline(lesson.tryIt.task)}</p>
                {#if lesson.tryIt.note}
                  <details class="deeper">
                    <summary>{ar.result.afterTrying}</summary>
                    <p>{@html inline(lesson.tryIt.note)}</p>
                  </details>
                {/if}
              </section>
            {/if}
          </article>
        {/if}
      {/key}
    </div>

    <footer class="player-bar">
      {#if note}
        <p class="player-note">{note}</p>
      {/if}
      <div class="player-actions">
        {#if phase === 'steps'}
          <button type="button" class="btn secondary" disabled={index === 0} onclick={back}>{ar.lesson.back}</button>
          <button type="button" class="btn primary" onclick={next}>
            {isLast ? ar.lesson.finish : ar.lesson.next}
          </button>
        {:else}
          <button type="button" class="btn primary" onclick={finish}>{ar.result.finish}</button>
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
    gap: 10px;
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

  .close:focus-visible,
  summary:focus-visible {
    outline: 3px solid var(--primary);
    outline-offset: 2px;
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

  .phase {
    flex: none;
    color: var(--primary);
    font-size: 0.8rem;
    font-weight: 700;
  }

  .count {
    flex: none;
    min-width: 2.8rem;
    color: var(--muted);
    font-size: 0.85rem;
    text-align: center;
    direction: ltr;
  }

  .player-article p {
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

  h3 {
    margin: 6px 0 0;
    font-size: 1.05rem;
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

  .score {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 14px 16px;
    border-radius: 16px;
    background: color-mix(in srgb, var(--primary) 14%, var(--surface));
  }

  .score strong {
    font-size: 1.8rem;
    direction: ltr;
  }

  .concepts {
    display: grid;
    gap: 8px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .tag {
    display: inline-block;
    min-width: 5.2rem;
    margin-inline-end: 6px;
    padding: 0 10px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--accent) 28%, var(--surface));
    font-size: 0.8rem;
    font-weight: 700;
    text-align: center;
  }

  .tag.good {
    background: color-mix(in srgb, var(--success) 24%, var(--surface));
  }

  .tryit {
    display: grid;
    gap: 10px;
    padding: 16px;
    border: 1px solid var(--line);
    border-radius: 16px;
    background: var(--surface);
  }
</style>
