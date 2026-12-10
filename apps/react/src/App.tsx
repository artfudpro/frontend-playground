import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { CATEGORIES } from "./data";
import { toggleFavourite, increment, decrement, reset } from "./store";
import type { AppDispatch, RootState } from "./store";
import "./styles.css";

export default function App() {
  const [search, setSearch] = useState("");
  const [dark, setDark] = useState(false);
  const favourites = useSelector((s: RootState) => s.favourites);
  const count = useSelector((s: RootState) => s.counter);
  const dispatch = useDispatch<AppDispatch>();
  useEffect(() => { document.documentElement.setAttribute("data-theme", dark ? "dark" : "light"); }, [dark]);
  const q = search.trim().toLowerCase();
  const filtered = CATEGORIES.map((c) => ({ ...c, skills: c.skills.filter((s) => s.toLowerCase().includes(q)) })).filter((c) => c.skills.length > 0);
  return (
    <div className="app">
      <header><div><h1>Skill Showcase — React</h1><p>The same demo app, built in React + Redux Toolkit.</p></div>
      <button onClick={() => setDark(!dark)}>{dark ? "☀️ Light" : "🌙 Dark"}</button></header>
      <main>
        <input className="search" type="search" placeholder="Search skills…" value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search skills" />
        <p className="stats">⭐ {favourites.length} favourite{favourites.length === 1 ? "" : "s"} · {CATEGORIES.flatMap((c) => c.skills).length} skills</p>
        {filtered.length === 0 ? <p className="empty">No skills match “{search}”.</p> : filtered.map((c) => (
          <section className="category" key={c.name}><h2>{c.name}</h2><ul className="skills">
            {c.skills.map((s) => (<li key={s}><button className={favourites.includes(s) ? "skill fav" : "skill"} onClick={() => dispatch(toggleFavourite(s))} aria-pressed={favourites.includes(s)}>{favourites.includes(s) ? "★ " : "☆ "}{s}</button></li>))}
          </ul></section>))}
        <section className="counter"><h2>Counter</h2><button onClick={() => dispatch(decrement())}>−</button><strong>{count}</strong><button onClick={() => dispatch(increment())}>+</button><button onClick={() => dispatch(reset())}>Reset</button></section>
      </main>
      <footer>React · TypeScript · Vite · Redux Toolkit</footer>
    </div>
  );
}
