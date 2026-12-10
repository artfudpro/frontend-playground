<template>
  <div class="app">
    <header><div><h1>Skill Showcase — Vue</h1><p>The same demo app, built in Vue 3 + Pinia.</p></div>
    <button @click="dark = !dark">{{ dark ? "☀️ Light" : "🌙 Dark" }}</button></header>
    <main>
      <input class="search" type="search" placeholder="Search skills…" v-model="search" aria-label="Search skills" />
      <p class="stats">⭐ {{ store.favourites.length }} favourite{{ store.favourites.length === 1 ? "" : "s" }} · {{ total }} skills</p>
      <p v-if="filtered.length === 0" class="empty">No skills match “{{ search }}”.</p>
      <section v-for="cat in filtered" :key="cat.name" class="category"><h2>{{ cat.name }}</h2><ul class="skills">
        <li v-for="skill in cat.skills" :key="skill"><button :class="store.favourites.includes(skill) ? 'skill fav' : 'skill'" :aria-pressed="store.favourites.includes(skill)" @click="store.toggleFavourite(skill)">{{ store.favourites.includes(skill) ? "★ " : "☆ " }}{{ skill }}</button></li>
      </ul></section>
      <section class="counter"><h2>Counter</h2><button @click="store.decrement()">−</button><strong>{{ store.count }}</strong><button @click="store.increment()">+</button><button @click="store.reset()">Reset</button></section>
    </main>
    <footer>Vue 3 · TypeScript · Vite · Pinia</footer>
  </div>
</template>
<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { CATEGORIES } from "./data";
import { useShowcaseStore } from "./store";
const store = useShowcaseStore();
const search = ref("");
const dark = ref(false);
watch(dark, (v) => document.documentElement.setAttribute("data-theme", v ? "dark" : "light"));
const total = CATEGORIES.flatMap((c) => c.skills).length;
const filtered = computed(() => {
  const q = search.value.trim().toLowerCase();
  return CATEGORIES.map((c) => ({ ...c, skills: c.skills.filter((s) => s.toLowerCase().includes(q)) })).filter((c) => c.skills.length > 0);
});
</script>
<style>@import "./styles.css";</style>
