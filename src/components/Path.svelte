<script>
  import { getCourses } from '../lib/content.js';
  import { ar } from '../lib/ar.js';
  import { icons } from '../lib/icons.js';
  import { minutesLabel } from '../lib/text.js';

  let { onopen } = $props();

  const courses = getCourses('ar');
</script>

<div class="path">
  <header>
    <h1>{ar.screens.path.title}</h1>
  </header>

  {#each courses as course (course.id)}
    <section class="course">
      <h2 class="course-title">{course.title}</h2>
      <p class="muted">{course.description}</p>

      {#each course.units as unit, ui (unit.id)}
        <div class="unit">
          <div class="unit-head">
            <span class="unit-no">{ar.path.unit} {ui + 1}</span>
            <h3>{unit.title}</h3>
            <p>{unit.description}</p>
          </div>

          <ol class="lessons">
            {#each unit.lessons as lesson, li (lesson.id)}
              <li>
                <button type="button" class="lesson-btn" disabled={!lesson.available} onclick={() => onopen(lesson.id)}>
                  <span class="node">{li + 1}</span>
                  <span class="lesson-text">
                    <span class="lesson-title">{lesson.title}</span>
                    <span class="lesson-meta">
                      {lesson.available ? minutesLabel(lesson.minutes) : ar.path.unavailable}
                    </span>
                  </span>
                  <span class="go">{@html icons.chevron}</span>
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
    gap: 22px;
    max-width: 640px;
    margin-inline: auto;
  }

  .course {
    display: grid;
    gap: 12px;
  }

  .course-title {
    margin: 0;
    font-size: 1.3rem;
    line-height: 1.5;
  }

  .course .muted {
    margin: -6px 0 0;
  }

  .unit {
    display: grid;
    gap: 10px;
    padding: 16px;
    border: 1px solid var(--line);
    border-radius: 18px;
    background: var(--surface);
  }

  .unit-no {
    color: var(--primary);
    font-size: 0.8rem;
    font-weight: 700;
  }

  .unit h3 {
    margin: 0;
    font-size: 1.1rem;
    line-height: 1.5;
  }

  .unit-head p {
    margin: 0;
    color: var(--muted);
    font-size: 0.9rem;
    line-height: 1.7;
  }

  .lessons {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .lessons li {
    position: relative;
  }

  .lessons li:not(:last-child)::after {
    content: '';
    position: absolute;
    inset-inline-start: 26px;
    top: 56px;
    width: 3px;
    height: 18px;
    background: var(--line);
  }

  .lesson-btn {
    display: flex;
    align-items: center;
    gap: 14px;
    width: 100%;
    min-height: 64px;
    padding: 8px 6px;
    border: 0;
    border-radius: 14px;
    background: none;
    color: var(--text);
    font: inherit;
    text-align: start;
    cursor: pointer;
  }

  .lesson-btn:disabled {
    opacity: 0.5;
    cursor: default;
  }

  .lesson-btn:focus-visible {
    outline: 3px solid var(--primary);
    outline-offset: 2px;
  }

  .node {
    flex: none;
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: var(--primary);
    color: var(--on-primary);
    font-weight: 700;
    box-shadow: 0 0 0 5px color-mix(in srgb, var(--primary) 22%, transparent);
  }

  .lesson-text {
    display: grid;
    flex: 1;
    line-height: 1.5;
  }

  .lesson-title {
    font-weight: 700;
  }

  .lesson-meta {
    color: var(--muted);
    font-size: 0.85rem;
  }

  .go {
    flex: none;
    color: var(--muted);
  }

  .go :global(svg) {
    display: block;
    width: 22px;
    height: 22px;
  }
</style>
