import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { CATEGORIES } from "../data";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: "./app.component.html",
  styleUrl: "./app.component.css",
})
export class AppComponent {
  search = "";
  dark = false;
  favourites: string[] = [];
  count = 0;
  total = CATEGORIES.flatMap((c) => c.skills).length;

  get filtered() {
    const q = this.search.trim().toLowerCase();
    return CATEGORIES.map((c) => ({ ...c, skills: c.skills.filter((s) => s.toLowerCase().includes(q)) })).filter((c) => c.skills.length > 0);
  }

  toggleTheme() {
    this.dark = !this.dark;
    document.documentElement.setAttribute("data-theme", this.dark ? "dark" : "light");
  }

  toggleFavourite(skill: string) {
    const i = this.favourites.indexOf(skill);
    if (i >= 0) this.favourites.splice(i, 1); else this.favourites.push(skill);
  }

  isFavourite(skill: string) { return this.favourites.includes(skill); }
  increment() { this.count++; }
  decrement() { this.count--; }
  reset() { this.count = 0; }
}
