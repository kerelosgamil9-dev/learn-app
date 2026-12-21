<script>
  import Placeholder from './components/Placeholder.svelte';
  import Path from './components/Path.svelte';
  import LessonPlayer from './components/LessonPlayer.svelte';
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

  // The lesson that is open (null = the main screens with the bottom bar).
  // We use the browser history so the phone's Back button closes the lesson instead of the app.
  let openLesson = $state(null);

  function openLessonById(id) {
    history.pushState({ lesson: id }, '');
    openLesson = id;
  }

  function closeLesson() {
    if (history.state && history.state.lesson) history.back();
    else openLesson = null;
  }

  $effect(() => {
    const onPop = (event) => {
      openLesson = event.state && event.state.lesson ? event.state.lesson : null;
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  });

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

{#if openLesson}
  <LessonPlayer lessonId={openLesson} onexit={closeLesson} />
{:else}
  <div class="shell">
    <main class="screen">
      {#if current === 'path'}
        <Path onopen={openLessonById} />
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
{/if}
