<script>
  import { settings } from '../lib/settings.svelte.js';
  import { palettes, fonts } from '../lib/themes.js';

  const modes = [
    { id: 'auto', label: 'تلقائي' },
    { id: 'light', label: 'نهاري' },
    { id: 'dark', label: 'ليلي' }
  ];

  const sizes = [
    { id: 's', label: 'صغير' },
    { id: 'm', label: 'متوسط' },
    { id: 'l', label: 'كبير' }
  ];
</script>

<div class="lab">
  <header>
    <h1>مختبر التصميم</h1>
    <p class="muted">جرّب الألوان والخطوط واطّلع على شكل الدرس. هذه الشاشة مؤقتة وتختفي بعد أن نختار.</p>
  </header>

  <section>
    <h2 class="group-title">الألوان</h2>
    <div class="chips">
      {#each Object.entries(palettes) as [id, p] (id)}
        <button
          type="button"
          class="chip"
          class:on={settings.palette === id}
          aria-pressed={settings.palette === id}
          onclick={() => (settings.palette = id)}
        >
          <span class="dots" aria-hidden="true">
            <i style="background: {p.light.primary}"></i>
            <i style="background: {p.light.accent}"></i>
          </span>
          {p.name}
        </button>
      {/each}
    </div>
  </section>

  <section>
    <h2 class="group-title">الخط</h2>
    <div class="chips">
      {#each Object.entries(fonts) as [id, f] (id)}
        <button
          type="button"
          class="chip"
          class:on={settings.font === id}
          aria-pressed={settings.font === id}
          style:font-family={f.family}
          onclick={() => (settings.font = id)}
        >
          {f.name}
        </button>
      {/each}
    </div>
  </section>

  <section>
    <h2 class="group-title">الوضع</h2>
    <div class="chips">
      {#each modes as m (m.id)}
        <button
          type="button"
          class="chip"
          class:on={settings.mode === m.id}
          aria-pressed={settings.mode === m.id}
          onclick={() => (settings.mode = m.id)}
        >
          {m.label}
        </button>
      {/each}
    </div>
  </section>

  <section>
    <h2 class="group-title">حجم الخط</h2>
    <div class="chips">
      {#each sizes as s (s.id)}
        <button
          type="button"
          class="chip"
          class:on={settings.size === s.id}
          aria-pressed={settings.size === s.id}
          onclick={() => (settings.size = s.id)}
        >
          {s.label}
        </button>
      {/each}
    </div>
  </section>

  <article class="lesson" aria-label="معاينة درس">
    <div class="topline">
      <span class="step">الخطوة 2 من 6</span>
      <span class="badges">
        <span class="badge">5 أيام متتالية</span>
        <span class="badge accent">240 نقطة</span>
      </span>
    </div>

    <div class="progress" role="progressbar" aria-valuenow="33" aria-valuemin="0" aria-valuemax="100">
      <span style="width: 33%"></span>
    </div>

    <h2 class="title">ما هو المتغيّر؟</h2>

    <p>
      تخيّل صندوقاً صغيراً مكتوباً عليه اسم. تضع بداخله شيئاً، وبعد قليل تعود إليه وتناديه باسمه،
      فتجد الشيء كما تركته.
    </p>
    <p>
      هذا بالضبط هو <strong>المتغيّر</strong> في البرمجة: مكان في ذاكرة الجهاز له اسم، نحفظ فيه
      قيمة لنستخدمها لاحقاً.
    </p>
    <p>لنعرض كلمة على الشاشة نستخدم الأمر <code class="inline-code" dir="ltr">print</code> هكذا:</p>

    <pre class="code" dir="ltr"><code>print("مرحبا")</code></pre>

    <div class="out">
      <span class="out-label">الناتج</span>
      <span>مرحبا</span>
    </div>

    <details>
      <summary>اشرح لي أعمق</summary>
      <p>
        المتغيّر ليس القيمة نفسها، بل هو الاسم الذي نحفظ تحته القيمة. لذلك يمكن أن تتغيّر القيمة
        داخل الصندوق نفسه أكثر من مرة، ويبقى الاسم كما هو.
      </p>
    </details>

    <div class="note">
      <strong>خطأ شائع:</strong>
      لا تنسَ علامتي التنصيص حول الكلمة. بدونهما يظنّ بايثون أن الكلمة اسم متغيّر غير موجود،
      فيظهر خطأ.
    </div>

    <div class="feedback ok">
      <strong>إجابة صحيحة.</strong> أحسنت، حصلت على 10 نقاط.
    </div>
    <div class="feedback bad">
      <strong>الإجابة غير صحيحة بعد.</strong> اقرأ التلميح ثم جرّب مرة أخرى.
    </div>

    <div class="actions">
      <button type="button" class="btn secondary">رجوع</button>
      <button type="button" class="btn primary">التالي</button>
    </div>
  </article>
</div>

<style>
  .lab {
    display: grid;
    gap: 22px;
    max-width: 640px;
    margin-inline: auto;
  }

  h1 {
    margin: 0;
    font-size: 1.6rem;
    line-height: 1.4;
  }

  .muted {
    margin: 4px 0 0;
    color: var(--muted);
  }

  .group-title {
    margin: 0 0 8px;
    font-size: 0.95rem;
    font-weight: 700;
  }

  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .chip {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    padding: 8px 14px;
    border: 1.5px solid var(--line);
    border-radius: 12px;
    background: var(--surface);
    color: var(--text);
    font: inherit;
    cursor: pointer;
  }

  .chip.on {
    border-color: var(--primary);
    background: color-mix(in srgb, var(--primary) 14%, var(--surface));
    font-weight: 700;
  }

  .chip:focus-visible,
  .btn:focus-visible,
  summary:focus-visible {
    outline: 3px solid var(--primary);
    outline-offset: 2px;
  }

  .dots {
    display: inline-flex;
  }

  .dots i {
    display: block;
    width: 14px;
    height: 14px;
    border-radius: 50%;
  }

  .dots i + i {
    margin-inline-start: -4px;
  }

  .lesson {
    display: grid;
    gap: 14px;
    padding: 18px;
    border: 1px solid var(--line);
    border-radius: 18px;
    background: var(--surface);
  }

  .lesson p {
    margin: 0;
    line-height: 1.95;
  }

  .topline {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .step {
    color: var(--muted);
    font-size: 0.85rem;
  }

  .badges {
    display: flex;
    gap: 6px;
  }

  .badge {
    padding: 0 10px;
    border-radius: 999px;
    background: var(--surface-2);
    font-size: 0.8rem;
  }

  .badge.accent {
    background: color-mix(in srgb, var(--accent) 30%, var(--surface));
  }

  .progress {
    height: 8px;
    overflow: hidden;
    border-radius: 999px;
    background: var(--surface-2);
  }

  .progress span {
    display: block;
    height: 100%;
    border-radius: 999px;
    background: var(--primary);
  }

  .title {
    margin: 0;
    font-size: 1.35rem;
    line-height: 1.5;
  }

  .inline-code {
    display: inline-block;
    padding: 0 8px;
    border-radius: 8px;
    background: var(--surface-2);
    font-family: var(--font-code);
    font-size: 0.95em;
    line-height: 1.6;
    unicode-bidi: isolate;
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

  details {
    padding: 2px 14px;
    border: 1px solid var(--line);
    border-radius: 14px;
  }

  summary {
    display: flex;
    align-items: center;
    min-height: 44px;
    color: var(--primary);
    font-weight: 700;
    cursor: pointer;
  }

  .note,
  .feedback {
    padding: 12px 14px;
    border-radius: 12px;
    background: var(--surface-2);
  }

  .note {
    border-inline-start: 5px solid var(--accent);
    background: color-mix(in srgb, var(--accent) 14%, var(--surface));
  }

  .feedback.ok {
    border-inline-start: 5px solid var(--success);
    background: color-mix(in srgb, var(--success) 14%, var(--surface));
  }

  .feedback.bad {
    border-inline-start: 5px solid var(--danger);
    background: color-mix(in srgb, var(--danger) 14%, var(--surface));
  }

  .actions {
    display: flex;
    gap: 10px;
  }

  .btn {
    flex: 1;
    min-height: 48px;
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
</style>
