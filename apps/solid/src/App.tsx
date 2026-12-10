import { createSignal, createMemo, createEffect, For, Show } from "solid-js";
import { CATEGORIES } from "./data";
import "./styles.css";

export default function App() {
  const [search, setSearch] = createSignal("");
  const [dark, setDark] = createSignal(false);
  const [favourites, setFavourites] = createSignal<string[]>([]);
  const [count, setCount] = createSignal(0);
  createEffect(() => { document.documentElement.setAttribute("data-theme", dark() ? "dark" : "light"); });
  const filtered = createMemo(() => {
    const q = search().trim().toLowerCase();
    return CATEGORIES.map((c) => ({ ...c, skills: c.skills.filter((s) => s.toLowerCase().includes(q)) })).filter((c) => c.skills.length > 0);
  });
  const total = CATEGORIES.flatMap((c) => c.skills).length;
  const toggle = (skill: string) => setFavourites((list) => (list.includes(skill) ? list.filter((s) => s !== skill) : [...list, skill]));
  return (
    <div class="app">
      <header><div><h1>Skill Showcase — SolidJS</h1><p>The same demo app, built in SolidJS.</p></div>
      <button onClick={() => setDark(!dark())}>{dark() ? "☀️ Light" : "🌙 Dark"}</button></header>
      <main>
        <input class="search" type="search" placeholder="Search skills…" value={search()} onInput={(e) => setSearch(e.currentTarget.value)} aria-label="Search skills" />
        <p class="stats">⭐ {favourites().length} favourite{favourites().length === 1 ? "" : "s"} · {total} skills</p>
        <Show when={filtered().length === 0}><p class="empty">No skills match “{search()}”.</p></Show>
        <For each={filtered()}>{(cat) => (
          <section class="category"><h2>{cat.name}</h2><ul class="skills">
            <For each={cat.skills}>{(skill) => (
              <li><button class={favourites().includes(skill) ? "skill fav" : "skill"} aria-pressed={favourites().includes(skill)} onClick={() => toggle(skill)}>{favourites().includes(skill) ? "★ " : "☆ "}{skill}</button></li>
            )}</For>
          </ul></section>
        )}</For>
        <section class="counter"><h2>Counter</h2><button onClick={() => setCount(count() - 1)}>−</button><strong>{count()}</strong><button onClick={() => setCount(count() + 1)}>+</button><button onClick={() => setCount(0)}>Reset</button></section>
      </main>
      <footer>SolidJS · TypeScript · Vite · Signals</footer>
    </div>
  );
}
