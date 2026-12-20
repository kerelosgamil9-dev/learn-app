<script>
  import Placeholder from './components/Placeholder.svelte';
  import { ar } from './lib/ar.js';
  import { icons } from './lib/icons.js';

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
</script>

<div class="shell">
  <main class="screen">
    <Placeholder title={currentTab.title} body={currentTab.body} />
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
