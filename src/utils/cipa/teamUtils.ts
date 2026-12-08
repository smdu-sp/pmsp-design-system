import type { CipaPerson } from "./types";

export function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(
      (word) =>
        word.length > 0 &&
        !["da", "de", "do", "das", "dos"].includes(word.toLowerCase()),
    );
  if (parts.length === 0) return "CI";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function matchesGroup(person: CipaPerson, selectedGroup: string): boolean {
  if (selectedGroup === "Todos") return true;
  if (selectedGroup === "Diretoria") {
    return Boolean(person.role && person.role !== "—");
  }
  return Boolean(
    person.department &&
      person.department.toLowerCase().includes(selectedGroup.toLowerCase()),
  );
}
