<div class="preview">
  <header>
    <h1>معاينة درس</h1>
    <p class="muted">شكل مؤقت لشاشة الدرس بالتصميم الذي اخترته.</p>
  </header>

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

    <div class="callout note">
      <strong>خطأ شائع:</strong>
      لا تنسَ علامتي التنصيص حول الكلمة. بدونهما يظنّ بايثون أن الكلمة اسم متغيّر غير موجود،
      فيظهر خطأ.
    </div>

    <div class="callout ok">
      <strong>إجابة صحيحة.</strong> أحسنت، حصلت على 10 نقاط.
    </div>
    <div class="callout bad">
      <strong>الإجابة غير صحيحة بعد.</strong> اقرأ التلميح ثم جرّب مرة أخرى.
    </div>

    <div class="actions">
      <button type="button" class="btn secondary">رجوع</button>
      <button type="button" class="btn primary">التالي</button>
    </div>
  </article>
</div>

<style>
  .preview {
    display: grid;
    gap: 18px;
    max-width: 640px;
    margin-inline: auto;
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

  details[open] summary::after {
    content: '−';
  }

  summary:focus-visible,
  .btn:focus-visible {
    outline: 3px solid var(--primary);
    outline-offset: 2px;
  }

  /* Callouts: a straight colored bar on the start side, clipped by the rounded corners. */
  .callout {
    position: relative;
    overflow: hidden;
    padding: 12px 18px;
    border-radius: 12px;
    background: var(--surface-2);
  }

  .callout::before {
    content: '';
    position: absolute;
    inset-block: 0;
    inset-inline-start: 0;
    width: 5px;
    background: var(--accent);
  }

  .callout.note {
    background: color-mix(in srgb, var(--accent) 14%, var(--surface));
  }

  .callout.ok {
    background: color-mix(in srgb, var(--success) 14%, var(--surface));
  }

  .callout.ok::before {
    background: var(--success);
  }

  .callout.bad {
    background: color-mix(in srgb, var(--danger) 14%, var(--surface));
  }

  .callout.bad::before {
    background: var(--danger);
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
