<script>
  import Placeholder from './components/Placeholder.svelte';
  import LessonPreview from './components/LessonPreview.svelte';
  import Settings from './components/Settings.svelte';
  import { ar } from './lib/ar.js';
  import { icons } from './lib/icons.js';
  import { settings, save } from './lib/settings.svelte.js';

  // The five main sections of the app (the bottom bar).
  const tabs = ['home', 'path', 'review', 'library', 'me'].map((id) => ({
    id,
    label: ar.tabs[id],
    icon: icons[id],
    title: ar.screens[id].title,
    body: ar.screens[id].body
  }));

  let current = $state('home');
  const currentTab = $derived(tabs.find((t) => t.id === current));

  // Apply the appearance settings to the page.
  $effect(() => {
    const root = document.documentElement;
    if (settings.mode === 'auto') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', settings.mode);
    }
    root.setAttribute('data-size', settings.size);
    save();
  });
</script>

<div class="shell">
  <main class="screen">
    {#if current === 'home'}
      <LessonPreview />
    {:else if current === 'me'}
      <Settings />
    {:else}
      <Placeholder title={currentTab.title} body={currentTab.body} />
    {/if}
  </main>

  <nav class="tabbar" aria-label={ar.nav}>
    {#each tabs as tab (tab.id)}
      <button
        type="button"
        class:active={current === tab.id}
        aria-current={current === tab.id ? 'page' : undefined}
        onclick={() => (current = tab.id)}
      >
        <span class="icon">{@html tab.icon}</span>
        <span class="label">{tab.label}</span>
      </button>
    {/each}
  </nav>
</div>
