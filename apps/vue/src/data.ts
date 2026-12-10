export interface Category { name: string; skills: string[]; }

export const CATEGORIES: Category[] = [
  { name: "Frontend", skills: ["Frontend", "Svelte", "Vue", "Redux", "Javascript", "Elm", "SolidJS", "React", "Typescript", "Angular"] },
  { name: "Backend", skills: ["Node.js", "PHP", "Laravel", "Python", "Django", "Ruby", "Ruby on Rails", "Java", "C++", "Scala", "Haskell", "Erlang", "Elixir", "Go", "C", "Deno", "ASP.NET", "Rust", "Perl"] },
  { name: "Mobile", skills: ["Kotlin", "Swift", "Dart", "Android", "Flutter", "iOS", "React Native"] },
  { name: "Database", skills: ["MySQL", "MongoDB", "Postgres"] },
  { name: "Blockchain", skills: ["Solidity", "Move"] },
  { name: "Design & Creative", skills: ["UI/UX Design", "Graphic Design", "Illustration", "Game Design", "Presentation Design", "Photography", "Video", "Video Editing"] },
  { name: "Content & Business", skills: ["Research", "Social Media", "Writing", "Community Manager", "Business Development"] },
];

export const ALL_SKILLS: string[] = CATEGORIES.flatMap((c) => c.skills);
