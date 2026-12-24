<script>
  import { inline } from '../lib/text.js';
  import { ar } from '../lib/ar.js';

  let { blocks } = $props();
</script>

<div class="blocks">
  {#each blocks as b, i (i)}
    {#if b.type === 'p'}
      <p>{@html inline(b.text)}</p>
    {:else if b.type === 'list'}
      <ul>
        {#each b.items as item, j (j)}
          <li>{@html inline(item)}</li>
        {/each}
      </ul>
    {:else if b.type === 'code'}
      <pre class="code" dir="ltr"><code>{b.code}</code></pre>
      {#if b.output}
        <div class="out"><span class="out-label">{ar.lesson.output}</span><span>{b.output}</span></div>
      {/if}
    {:else if b.type === 'output'}
      <div class="out"><span class="out-label">{ar.lesson.output}</span><span>{b.text}</span></div>
    {:else if b.type === 'callout'}
      <div class="callout {b.tone}">{@html inline(b.text)}</div>
    {:else if b.type === 'timeline'}
      <ol class="timeline">
        {#each b.items as it, j (j)}
          <li>
            <span class="when">{it.when}</span>
            <div class="what">
              <strong>{it.title}</strong>
              {#if it.text}<span>{@html inline(it.text)}</span>{/if}
            </div>
          </li>
        {/each}
      </ol>
    {:else if b.type === 'compare'}
      <div class="compare">
        <section class="side left">
          <h4>{b.left.title}</h4>
          <ul>
            {#each b.left.items as it, j (j)}
              <li>{@html inline(it)}</li>
            {/each}
          </ul>
        </section>
        <section class="side right">
          <h4>{b.right.title}</h4>
          <ul>
            {#each b.right.items as it, j (j)}
              <li>{@html inline(it)}</li>
            {/each}
          </ul>
        </section>
      </div>
    {:else if b.type === 'image'}
      <img src={b.src} alt={b.alt} />
    {/if}
  {/each}
</div>

<style>
  .blocks {
    display: grid;
    gap: 14px;
  }

  p {
    margin: 0;
    line-height: 1.95;
  }

  ul {
    margin: 0;
    padding-inline-start: 1.3rem;
  }

  li {
    line-height: 1.9;
  }

  li + li {
    margin-top: 8px;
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

  .out {
    display: flex;
    align-items: baseline;
    gap: 10px;
    padding: 10px 14px;
    border: 1px dashed var(--line);
    border-radius: 12px;
  }

  .out-label {
    color: var(--muted);
    font-size: 0.8rem;
  }

  /* Callouts: a straight colored bar on the start side, clipped by the rounded corners. */
  .callout {
    position: relative;
    overflow: hidden;
    padding: 12px 18px;
    border-radius: 12px;
    background: color-mix(in srgb, var(--primary) 12%, var(--surface));
    line-height: 1.9;
  }

  .callout::before {
    content: '';
    position: absolute;
    inset-block: 0;
    inset-inline-start: 0;
    width: 5px;
    background: var(--primary);
  }

  .callout.note {
    background: color-mix(in srgb, var(--accent) 14%, var(--surface));
  }

  .callout.note::before {
    background: var(--accent);
  }

  .callout.mistake {
    background: color-mix(in srgb, var(--danger) 12%, var(--surface));
  }

  .callout.mistake::before {
    background: var(--danger);
  }

  /* Timeline: a vertical line on the start side, one dot per event. */
  .timeline {
    position: relative;
    display: grid;
    gap: 16px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .timeline::before {
    content: '';
    position: absolute;
    inset-block: 8px;
    inset-inline-start: 6px;
    width: 3px;
    border-radius: 2px;
    background: var(--line);
  }

  .timeline li {
    position: relative;
    display: grid;
    gap: 2px;
    padding-inline-start: 30px;
  }

  .timeline li::before {
    content: '';
    position: absolute;
    inset-inline-start: 0;
    top: 6px;
    width: 15px;
    height: 15px;
    border: 3px solid var(--primary);
    border-radius: 50%;
    background: var(--bg);
  }

  .when {
    color: var(--primary);
    font-size: 0.8rem;
    font-weight: 700;
  }

  .what {
    display: grid;
    gap: 2px;
    line-height: 1.7;
  }

  .what span {
    color: var(--muted);
    font-size: 0.9rem;
  }

  /* Compare: two cards side by side. */
  .compare {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 10px;
  }

  .side {
    padding: 12px 14px;
    border: 2px solid var(--line);
    border-radius: 14px;
    background: var(--surface);
  }

  .side.left {
    border-color: color-mix(in srgb, var(--primary) 55%, var(--line));
  }

  .side.right {
    border-color: color-mix(in srgb, var(--accent) 65%, var(--line));
  }

  .side h4 {
    margin: 0 0 6px;
    font-size: 0.95rem;
    line-height: 1.5;
  }

  .side ul {
    margin: 0;
    padding-inline-start: 1.1rem;
    font-size: 0.9rem;
  }

  .side li {
    line-height: 1.7;
  }

  img {
    max-width: 100%;
    height: auto;
    border-radius: 12px;
  }
</style>
