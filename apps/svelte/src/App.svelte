<script lang="ts">
  import { CATEGORIES } from "./data";
  import { favourites, count, toggleFavourite } from "./store";
  import "./styles.css";
  let search = "";
  let dark = false;
  $: document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  $: q = search.trim().toLowerCase();
  $: filtered = CATEGORIES.map((c) => ({ ...c, skills: c.skills.filter((s) => s.toLowerCase().includes(q)) })).filter((c) => c.skills.length > 0);
  $: total = CATEGORIES.flatMap((c) => c.skills).length;
</script>

<div class="app">
  <header><div><h1>Skill Showcase — Svelte</h1><p>The same demo app, built in Svelte.</p></div>
  <button on:click={() => (dark = !dark)}>{dark ? "☀️ Light" : "🌙 Dark"}</button></header>
  <main>
    <input class="search" type="search" placeholder="Search skills…" bind:value={search} aria-label="Search skills" />
    <p class="stats">⭐ {$favourites.length} favourite{$favourites.length === 1 ? "" : "s"} · {total} skills</p>
    {#if filtered.length === 0}<p class="empty">No skills match “{search}”.</p>{/if}
    {#each filtered as cat}<section class="category"><h2>{cat.name}</h2><ul class="skills">
      {#each cat.skills as skill}<li><button class={$favourites.includes(skill) ? "skill fav" : "skill"} aria-pressed={$favourites.includes(skill)} on:click={() => toggleFavourite(skill)}>{$favourites.includes(skill) ? "★ " : "☆ "}{skill}</button></li>{/each}
    </ul></section>{/each}
    <section class="counter"><h2>Counter</h2><button on:click={() => count.update((n) => n - 1)}>−</button><strong>{$count}</strong><button on:click={() => count.update((n) => n + 1)}>+</button><button on:click={() => count.set(0)}>Reset</button></section>
  </main>
  <footer>Svelte · TypeScript · Vite · Svelte stores</footer>
</div>
