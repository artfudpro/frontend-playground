import { writable } from "svelte/store";
export const favourites = writable<string[]>([]);
export const count = writable(0);
export function toggleFavourite(skill: string) {
  favourites.update((list) => (list.includes(skill) ? list.filter((s) => s !== skill) : [...list, skill]));
}
