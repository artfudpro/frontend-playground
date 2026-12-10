import { defineStore } from "pinia";
export const useShowcaseStore = defineStore("showcase", {
  state: () => ({ favourites: [] as string[], count: 0 }),
  actions: {
    toggleFavourite(skill: string) {
      const i = this.favourites.indexOf(skill);
      if (i >= 0) this.favourites.splice(i, 1); else this.favourites.push(skill);
    },
    increment() { this.count++; },
    decrement() { this.count--; },
    reset() { this.count = 0; },
  },
});
