<script>
  import { getCourses } from '../lib/content.js';
  import { isDone } from '../lib/progress.svelte.js';
  import { ar } from '../lib/ar.js';
  import { icons } from '../lib/icons.js';
  import { minutesLabel } from '../lib/text.js';

  let { onopen } = $props();

  // Horizontal shifts that make the buttons wind like a path.
  const SHIFTS = [0, 38, 58, 38, 0, -38, -58, -38];

  // Give every lesson its position on the winding path (continues across units).
  const courses = getCourses('ar').map((course) => {
    let n = 0;
    return {
      ...course,
      units: course.units.map((unit) => ({
        ...unit,
        lessons: unit.lessons.map((lesson) => ({ ...lesson, shift: SHIFTS[n++ % SHIFTS.length] }))
      }))
    };
  });

  // Linear map: done lessons, then ONE current lesson, then locked lessons.
  function statusMap(course) {
    const map = {};
    let currentFound = false;
    for (const unit of course.units) {
      for (const lesson of unit.lessons) {
        if (!lesson.available) map[lesson.id] = 'locked';
        else if (isDone(lesson.id)) map[lesson.id] = 'done';
        else if (!currentFound) {
          map[lesson.id] = 'current';
          currentFound = true;
        } else map[lesson.id] = 'locked';
      }
    }
    return map;
  }

  const statuses = $derived(Object.fromEntries(courses.map((c) => [c.id, statusMap(c)])));

  const iconFor = { current: icons.play, done: icons.check, locked: icons.lock };
</script>

<div class="path">
  {#each courses as course (course.id)}
    <section class="course">
      <header class="course-head">
        <span class="eyebrow">{ar.path.course}</span>
        <h1>{course.title}</h1>
        <p>{course.description}</p>
      </header>

      {#each course.units as unit, ui (unit.id)}
        <div class="unit">
          <div class="banner">
            <span class="banner-no">{ar.path.unit} {ui + 1}</span>
            <h2>{unit.title}</h2>
            <p>{unit.description}</p>
          </div>

          <ol class="nodes">
            {#each unit.lessons as lesson (lesson.id)}
              {@const status = statuses[course.id][lesson.id]}
              <li style="--shift: {lesson.shift}px">
                <button
                  type="button"
                  class="node-btn {status}"
                  disabled={status === 'locked'}
                  aria-label={lesson.title}
                  onclick={() => onopen(lesson.id)}
                >
                  {#if status === 'current'}
                    <span class="start-chip">{ar.path.start}</span>
                  {/if}
                  <span class="circle">{@html iconFor[status]}</span>
                  <span class="label">{lesson.title}</span>
                  <span class="meta">
                    {#if !lesson.available}{ar.path.unavailable}{:else}{minutesLabel(lesson.minutes)}{/if}
                  </span>
                </button>
              </li>
            {/each}
          </ol>
        </div>
      {/each}
    </section>
  {/each}
</div>

<style>
  .path {
    display: grid;
    gap: 24px;
    max-width: 640px;
    margin-inline: auto;
  }

  .course-head {
    display: grid;
    gap: 6px;
  }

  .eyebrow {
    justify-self: start;
    padding: 0 12px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--primary) 16%, var(--surface));
    color: var(--primary);
    font-size: 0.8rem;
    font-weight: 700;
  }

  .course-head h1 {
    margin: 0;
  }

  .course-head p {
    margin: 0;
    color: var(--muted);
    line-height: 1.8;
  }

  .unit {
    display: grid;
    gap: 18px;
  }

  /* The unit banner stays at the top while you scroll through the unit. */
  .banner {
    position: sticky;
    top: var(--safe-area-inset-top, env(safe-area-inset-top, 0px));
    z-index: 2;
    display: grid;
    gap: 2px;
    padding: 12px 16px;
    border-radius: 16px;
    background: var(--primary);
    color: var(--on-primary);
    box-shadow: 0 4px 0 color-mix(in srgb, var(--primary) 65%, black);
  }

  .banner-no {
    font-size: 0.8rem;
    font-weight: 700;
    opacity: 0.85;
  }

  .banner h2 {
    margin: 0;
    font-size: 1.15rem;
    line-height: 1.5;
  }

  .banner p {
    margin: 0;
    font-size: 0.85rem;
    line-height: 1.6;
    opacity: 0.9;
  }

  .nodes {
    display: grid;
    gap: 24px;
    justify-items: center;
    margin: 0;
    padding: 6px 0 12px;
    list-style: none;
  }

  .nodes li {
    transform: translateX(var(--shift, 0px));
  }

  .node-btn {
    position: relative;
    display: grid;
    justify-items: center;
    gap: 6px;
    width: 150px;
    padding: 0;
    border: 0;
    background: none;
    color: var(--text);
    font: inherit;
    cursor: pointer;
  }

  .node-btn.current {
    margin-top: 30px;
  }

  .node-btn:disabled {
    cursor: default;
  }

  .circle {
    display: grid;
    place-items: center;
    width: 76px;
    height: 76px;
    border-radius: 50%;
    background: var(--primary);
    color: var(--on-primary);
    box-shadow: 0 6px 0 color-mix(in srgb, var(--primary) 65%, black);
    transition: transform 0.1s ease, box-shadow 0.1s ease;
  }

  .circle :global(svg) {
    width: 34px;
    height: 34px;
  }

  .current .circle {
    box-shadow:
      0 6px 0 color-mix(in srgb, var(--primary) 65%, black),
      0 0 0 9px color-mix(in srgb, var(--primary) 22%, transparent);
  }

  .done .circle {
    background: var(--success);
    box-shadow: 0 6px 0 color-mix(in srgb, var(--success) 65%, black);
  }

  .locked .circle {
    background: var(--surface-2);
    color: var(--muted);
    box-shadow: 0 6px 0 var(--line);
  }

  .node-btn:not(:disabled):active .circle {
    transform: translateY(4px);
    box-shadow: 0 2px 0 color-mix(in srgb, var(--primary) 65%, black);
  }

  .node-btn:focus-visible {
    outline: 3px solid var(--primary);
    outline-offset: 6px;
    border-radius: 18px;
  }

  .start-chip {
    position: absolute;
    top: -34px;
    padding: 0 14px;
    border: 1.5px solid var(--line);
    border-radius: 12px;
    background: var(--surface);
    color: var(--primary);
    font-size: 0.85rem;
    font-weight: 700;
  }

  .label {
    font-size: 0.9rem;
    font-weight: 700;
    line-height: 1.5;
    text-align: center;
  }

  .locked .label {
    color: var(--muted);
  }

  .meta {
    color: var(--muted);
    font-size: 0.78rem;
  }
</style>
