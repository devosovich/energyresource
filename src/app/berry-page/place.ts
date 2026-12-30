/**
 * Every berry page has the same sections, so switching berries keeps the visitor at the same section
 * and offset instead of jumping to the top of the new page.
 */
const KEY = 'keep';
const MAX_AGE = 15_000;

export function rememberPlace(link: HTMLElement): void {
  const sections = [...document.querySelector('main')!.children];
  const section =
    link.closest('.pick,.pick-low') ??
    sections.filter((s) => s.getBoundingClientRect().top <= 1).pop() ??
    sections[0];
  const place = { i: sections.indexOf(section), top: section.getBoundingClientRect().top, t: Date.now() };
  try {
    sessionStorage.setItem(KEY, JSON.stringify(place));
  } catch {
    // Storage is blocked: the next page simply opens at the top.
  }
}

export function restorePlace(main: Element): void {
  let place: { i: number; top: number; t: number } | null = null;
  try {
    place = JSON.parse(sessionStorage.getItem(KEY) ?? 'null');
    sessionStorage.removeItem(KEY);
  } catch {
    // Storage is blocked or the record is broken.
  }
  if (!place || Date.now() - place.t > MAX_AGE) return;

  const { i, top } = place;
  history.scrollRestoration = 'manual';
  let moved = false;
  for (const name of ['wheel', 'touchstart', 'keydown']) {
    addEventListener(name, () => (moved = true), { once: true, passive: true });
  }
  const scroll = () => {
    const section = main.children[i];
    if (section && !moved) {
      scrollTo({ top: scrollY + section.getBoundingClientRect().top - top, behavior: 'instant' });
    }
  };
  // Repeated once photos and fonts have settled the layout.
  scroll();
  if (document.readyState !== 'complete') addEventListener('load', scroll, { once: true });
  document.fonts?.ready.then(() => requestAnimationFrame(scroll));
}
