// The project used to be called GigaBIT and stored its settings under `gigabit-*` keys.
// Copy them to the `playlogix-*` names once so returning users keep their theme, recent
// problems and submission history. The old keys are left in place.
export function migrateLegacyStorage(): void {
  try {
    for (const key of Object.keys(localStorage)) {
      if (!key.startsWith('gigabit-')) continue;
      const next = `playlogix-${key.slice('gigabit-'.length)}`;
      if (localStorage.getItem(next) === null) {
        localStorage.setItem(next, localStorage.getItem(key) as string);
      }
    }
  } catch {
    // storage unavailable: nothing to migrate
  }
}
