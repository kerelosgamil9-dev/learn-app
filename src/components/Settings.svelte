<script>
  import { settings } from '../lib/settings.svelte.js';
  import { storageName, storageDetail } from '../lib/storage.js';
  import { ar } from '../lib/ar.js';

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

<div class="settings">
  <header>
    <h1>أنا</h1>
    <p class="muted">ستظهر هنا إنجازاتك وشهاداتك. وهذه إعدادات المظهر.</p>
  </header>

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

  <section>
    <h2 class="group-title">{ar.settings.storageTitle}</h2>
    <p class="muted">{storageName() === 'sqlite' ? ar.settings.storageSqlite : ar.settings.storageBrowser}</p>
    {#if storageDetail()}
      <p class="muted small" dir="ltr">{storageDetail()}</p>
    {/if}
  </section>
</div>
