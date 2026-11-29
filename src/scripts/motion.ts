/**
 * Shared scroll-reveal and section-hierarchy motion controller for DS Roofing.
 * - Progressively activated only when `html.has-motion` is present and reduced-motion is off.
 * - Marks `window.__dsMotionReady = true` so the inline head failsafe knows motion initialised.
 * - Reveals each element once when ~12% (10–15%) enters the viewport, keeps scrolled-past items
 *   immediately settled during fast scrolling, and refreshes cleanly on filters, tabs, or jumps.
 */

declare global {
  interface Window {
    __dsMotionReady?: boolean;
  }
}

export function initMotion(): void {
  window.__dsMotionReady = true;

  const root = document.documentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const allTargets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));

  if (reduced || !root.classList.contains('has-motion')) {
    root.classList.remove('has-motion');
    allTargets.forEach((el) => {
      el.classList.remove('is-animating');
      el.style.removeProperty('--reveal-delay');
      el.classList.add('is-revealed');
    });
    return;
  }

  const isMobile = window.matchMedia('(max-width: 639px)').matches;
  const defaultStep = 70;
  const maxDur = isMobile ? 600 : 650;

  const isVisibleElement = (el: HTMLElement): boolean => {
    return !el.closest('[hidden]') && el.offsetParent !== null;
  };

  const assignGroupDelays = (scope: ParentNode = document): void => {
    scope.querySelectorAll<HTMLElement>('[data-reveal-group]').forEach((group) => {
      const rawStep = Number(group.dataset.revealStep) || defaultStep;
      const step = isMobile ? Math.round(rawStep * 0.62) : rawStep;
      const maxCap = group.dataset.revealCap ? Number(group.dataset.revealCap) : 3;
      const rawBase = Number(group.dataset.revealBase) || 0;
      const baseDelay = isMobile ? Math.round(rawBase * 0.62) : rawBase;
      const groupParentReveal = group.closest('[data-reveal]');

      const items = Array.from(group.querySelectorAll<HTMLElement>('[data-reveal]')).filter(
        (item) =>
          item.parentElement?.closest('[data-reveal]') === groupParentReveal &&
          isVisibleElement(item)
      );

      items.forEach((item, idx) => {
        if (!item.dataset.revealDelay && !item.classList.contains('is-revealed')) {
          const delay = baseDelay + Math.min(idx, maxCap) * step;
          item.style.setProperty('--reveal-delay', `${delay}ms`);
        }
      });
    });
  };

  assignGroupDelays(document);

  // Apply explicit data-reveal-delay attributes (e.g. supporting copy closely following heading)
  document.querySelectorAll<HTMLElement>('[data-reveal-delay]').forEach((el) => {
    const ms = Number(el.dataset.revealDelay);
    if (!Number.isNaN(ms)) {
      const scaled = isMobile ? Math.round(ms * 0.62) : ms;
      el.style.setProperty('--reveal-delay', `${scaled}ms`);
    }
  });

  /**
   * True once ~12% (10–15%) of the element has entered the viewport from below.
   * Caps required pixel entry at 15% of viewport height so tall containers never stall.
   */
  const hasEnteredViewport = (rect: DOMRect, vh: number): boolean => {
    if (rect.top >= vh) return false;
    const minEntry = Math.min(Math.max(rect.height * 0.12, 18), vh * 0.15);
    return vh - rect.top >= minEntry;
  };

  const revealEl = (el: HTMLElement, immediate = false): void => {
    if (el.classList.contains('is-revealed')) return;
    if (immediate) {
      el.classList.remove('is-animating');
      el.style.removeProperty('--reveal-delay');
      el.classList.add('is-revealed');
      return;
    }

    if (!el.classList.contains('is-animating')) {
      el.classList.add('is-animating');
      // Force style flush so transition applies cleanly even if armed dynamically
      void el.offsetWidth;
    }

    const rawDelay = parseFloat(el.style.getPropertyValue('--reveal-delay') || '0') || 0;
    el.classList.add('is-revealed');
    window.setTimeout(() => {
      el.classList.remove('is-animating');
      el.style.removeProperty('--reveal-delay');
    }, maxDur + rawDelay + 100);
  };

  let observer: IntersectionObserver | null = null;

  // Reveal elements already inside or above the initial viewport immediately without FOUC lag,
  // and arm .is-animating on below-the-fold items so their scroll entrance transitions smoothly.
  const initialVh = window.innerHeight || document.documentElement.clientHeight || 900;
  allTargets.forEach((el) => {
    if (!isVisibleElement(el)) return;
    const rect = el.getBoundingClientRect();
    if (rect.bottom <= 0 || hasEnteredViewport(rect, initialVh)) {
      revealEl(el, true);
    } else {
      el.classList.add('is-animating');
    }
  });

  const revealInOrAboveViewport = (immediateVisible = false): void => {
    const curVh = window.innerHeight || document.documentElement.clientHeight || 900;
    document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-revealed)').forEach((el) => {
      if (!isVisibleElement(el)) return;
      const rect = el.getBoundingClientRect();
      if (rect.bottom <= 0) {
        revealEl(el, true);
        observer?.unobserve(el);
      } else if (hasEnteredViewport(rect, curVh)) {
        revealEl(el, immediateVisible);
        observer?.unobserve(el);
      }
    });
  };

  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(
      (entries) => {
        const curVh = window.innerHeight || document.documentElement.clientHeight || 900;
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const target = entry.target as HTMLElement;
          if (!isVisibleElement(target)) return;
          const rect = target.getBoundingClientRect();
          if (rect.bottom <= 0) {
            revealEl(target, true);
            observer?.unobserve(target);
          } else if (hasEnteredViewport(rect, curVh)) {
            revealEl(target, false);
            observer?.unobserve(target);
          }
        });
      },
      {
        threshold: [0.05, 0.12, 0.2],
      }
    );

    allTargets.forEach((el) => {
      if (!el.classList.contains('is-revealed')) {
        observer?.observe(el);
      }
    });
  } else {
    allTargets.forEach((el) => revealEl(el, true));
  }

  let scrollScheduled = false;
  const onScrollOrResize = (): void => {
    if (scrollScheduled) return;
    scrollScheduled = true;
    requestAnimationFrame(() => {
      scrollScheduled = false;
      revealInOrAboveViewport(false);
    });
  };

  window.addEventListener('scroll', onScrollOrResize, { passive: true });
  window.addEventListener('resize', onScrollOrResize, { passive: true });
  window.addEventListener('hashchange', () => {
    setTimeout(() => revealInOrAboveViewport(true), 60);
  });

  document.addEventListener('ds:reveal-refresh', (event) => {
    const custom = event as CustomEvent<{ root?: Element | null }>;
    const scope = custom.detail?.root ?? document;
    assignGroupDelays(scope);
    requestAnimationFrame(() => {
      const curVh = window.innerHeight || document.documentElement.clientHeight || 900;
      scope.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-revealed)').forEach((el) => {
        if (!isVisibleElement(el)) return;
        const rect = el.getBoundingClientRect();
        if (rect.bottom <= 0 || rect.top <= curVh * 0.94) {
          revealEl(el, true);
          observer?.unobserve(el);
        } else {
          el.classList.add('is-animating');
          observer?.observe(el);
        }
      });
    });
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMotion, { once: true });
} else {
  initMotion();
}
