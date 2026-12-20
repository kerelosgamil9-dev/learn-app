<script>
  import Placeholder from './components/Placeholder.svelte';
  import DesignLab from './components/DesignLab.svelte';
  import { ar } from './lib/ar.js';
  import { icons } from './lib/icons.js';
  import { settings, save } from './lib/settings.svelte.js';
  import { applyTheme } from './lib/theme.js';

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

  // Follow the phone's light/dark setting when the mode is "auto".
  let systemDark = $state(window.matchMedia('(prefers-color-scheme: dark)').matches);

  $effect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (event) => {
      systemDark = event.matches;
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  });

  $effect(() => {
    applyTheme(settings, systemDark);
    save();
  });
</script>

<div class="shell">
  <main class="screen">
    {#if current === 'home'}
      <DesignLab />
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
