/**
 * Scroll and layout effects of the page. They write classes and styles directly instead of going
 * through Angular, because they run on every scroll frame. Returns a function that stops them.
 */
export function startEffects(host: HTMLElement): () => void {
  const stop = new AbortController();
  const { signal } = stop;
  const observers: IntersectionObserver[] = [];
  const observe = (callback: IntersectionObserverCallback, rootMargin: string) => {
    const observer = new IntersectionObserver(callback, { rootMargin });
    observers.push(observer);
    return observer;
  };
  const $ = (selector: string) => host.querySelector<HTMLElement>(selector)!;
  const $$ = (selector: string) => host.querySelectorAll<HTMLElement>(selector);
  const header = $('header');

  const fit = () => fitText($$('h1,h2'), $('.word'));
  fit();
  document.fonts?.ready.then(fit);
  let width = innerWidth;
  addEventListener(
    'resize',
    () => {
      // Phones fire `resize` when the address bar hides; only a new width changes the text.
      if (innerWidth === width) return;
      width = innerWidth;
      fit();
    },
    { signal },
  );

  // The header tabs are hidden while the photo cards with the same links are on screen.
  observe(
    ([entry]) => header.classList.toggle('at-pick', entry.isIntersecting),
    '-140px 0px 0px 0px',
  ).observe($('.pick'));

  if (matchMedia('(prefers-reduced-motion:reduce)').matches) {
    header.classList.add('solid');
  } else {
    // Texts below the fold fade in as they scroll into view.
    const reveal = observe((entries, observer) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach(({ target }, n) => {
          const element = target as HTMLElement;
          element.style.transitionDelay = `${n * 90}ms`;
          element.classList.remove('wait');
          observer.unobserve(element);
          element.addEventListener('transitionend', () => (element.style.transitionDelay = ''), {
            once: true,
          });
        });
    }, '0px 0px -8% 0px');
    $$('.txt>:not(ul),.mail,.about>.word,.about>.eye').forEach((element) => {
      if (element.getBoundingClientRect().top > innerHeight) {
        element.classList.add('wait');
        reveal.observe(element);
      }
    });

    // Parallax eases towards its target, and only for photos near the screen.
    const near = new Map<HTMLElement, number | null>();
    const statement = $('.statement');
    let running = false;
    const tick = () => {
      if (signal.aborted) return;
      let moving = false;
      const height = innerHeight;
      near.forEach((previous, photo) => {
        const rect = photo.parentElement!.getBoundingClientRect();
        const target = -((rect.top + rect.height / 2 - height / 2) / (height + rect.height)) * 60;
        const y = previous === null ? target : previous + (target - previous) * 0.14;
        near.set(photo, y);
        if (Math.abs(target - y) > 0.1) moving = true;
        const image = photo.firstElementChild as HTMLElement;
        image.style.transform = `translate3d(0,${y.toFixed(2)}px,0) scale(1.14)`;
      });
      // Words of the statement light up one by one.
      const words = statement.children;
      const progress = (height * 0.92 - statement.getBoundingClientRect().top) / (height * 0.4);
      for (let i = 0; i < words.length; i++) {
        words[i].classList.toggle('dim', i >= progress * words.length);
      }
      header.classList.toggle('solid', scrollY > height * 0.6);
      running = moving;
      if (moving) requestAnimationFrame(tick);
    };
    const wake = () => {
      if (running) return;
      running = true;
      requestAnimationFrame(tick);
    };
    const visible = observe((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) near.set(target as HTMLElement, null);
        else near.delete(target as HTMLElement);
      }
      wake();
    }, '20% 0px');
    $$('.bg').forEach((photo) => visible.observe(photo));
    addEventListener('scroll', wake, { passive: true, signal });
    addEventListener('resize', wake, { signal });
    wake();
  }

  return () => {
    stop.abort();
    observers.forEach((observer) => observer.disconnect());
  };
}

/** Long words (Dutch, German) shrink headings until they fit; the big word fills the width. */
function fitText(headings: NodeListOf<HTMLElement>, word: HTMLElement): void {
  headings.forEach((heading) => {
    heading.style.fontSize = '';
    let size = parseFloat(getComputedStyle(heading).fontSize);
    while (heading.clientWidth && heading.scrollWidth > heading.clientWidth + 1 && size > 22) {
      heading.style.fontSize = `${--size}px`;
    }
  });
  word.style.fontSize = '100px';
  const range = document.createRange();
  range.selectNodeContents(word);
  const textWidth = range.getBoundingClientRect().width;
  word.style.fontSize = `${Math.min(260, (100 * (word.clientWidth - 32)) / textWidth)}px`;
}
