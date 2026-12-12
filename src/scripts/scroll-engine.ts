// Scrolltide AI Studio — single rAF scroll engine (patterns/engine.md + patterns/reveals.md)
import Lenis from 'lenis';
import { clamp, easeOutCubic, lerp, pinProgress, range, viewportProgress } from './scroll-math';

type FrameCallback = (time: number) => void;

const subscribers = new Set<FrameCallback>();
let lenis: Lenis | null = null;
let started = false;
let reducedMotion = false;

export function isReducedMotion(): boolean {
  return reducedMotion;
}

export function onFrame(fn: FrameCallback): () => void {
  subscribers.add(fn);
  return () => subscribers.delete(fn);
}

/**
 * Run render(p) for one pinned section, only while it's on screen and only when its
 * progress actually moved.
 */
export function drive(
  section: HTMLElement,
  render: (p: number, rect: DOMRect, vh: number) => void,
): () => void {
  let last = -1;
  let lastWidth = -1;
  const tick = () => {
    const { p, rect, vh } = pinProgress(section);
    const vw = window.innerWidth;
    const onScreen = rect.bottom >= -vh * 0.25 && rect.top <= vh * 1.25;
    if (!onScreen && last !== -1) return;
    if (Math.abs(p - last) < 0.00005 && vw === lastWidth) return;
    last = p;
    lastWidth = vw;
    render(p, rect, vh);
  };
  tick();
  return onFrame(tick);
}

/**
 * Run render(p) for an ordinary section travelling across the viewport (0 = entering bottom, 1 = leaving top).
 */
export function driveViewport(
  section: HTMLElement,
  render: (p: number, rect: DOMRect, vh: number) => void,
): () => void {
  let last = -1;
  const tick = () => {
    const { p, rect, vh } = viewportProgress(section);
    const onScreen = rect.bottom >= -120 && rect.top <= vh + 120;
    if (!onScreen && last !== -1) return;
    if (Math.abs(p - last) < 0.0002) return;
    last = p;
    render(p, rect, vh);
  };
  tick();
  return onFrame(tick);
}

/** Smoothly scroll to an element selector, element, or Y position via Lenis when active. */
export function scrollToTarget(hashOrY: string | number | HTMLElement, instant = false): void {
  const target =
    typeof hashOrY === 'string'
      ? document.querySelector<HTMLElement>(hashOrY)
      : hashOrY;
  if (target == null) return;

  if (lenis && !instant) {
    lenis.scrollTo(target, { duration: 1.2, offset: -80 });
  } else if (lenis && instant) {
    lenis.scrollTo(target, { immediate: true, offset: -80 });
  } else if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: instant ? 'auto' : 'smooth' });
  } else {
    target.scrollIntoView({ behavior: instant ? 'auto' : 'smooth', block: 'start' });
  }
}

/** Watches [data-reveal] inside root (patterns/reveals.md). */
export function watchReveals(root: Document | HTMLElement = document): () => void {
  const markVisible = () => {
    const vh = window.innerHeight;
    root.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.96) {
        el.classList.add('is-in');
      }
    });
  };

  if (reducedMotion || !('IntersectionObserver' in window)) {
    root.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-in'));
    return () => {};
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.01 },
  );

  const watch = () => {
    root.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add('is-in');
      } else {
        io.observe(el);
      }
    });
  };
  watch();

  // Keep reveals synchronized when scripts or anchor jumps move scrollY instantaneously
  const onScrollSync = () => markVisible();
  window.addEventListener('scroll', onScrollSync, { passive: true });

  const mo = new MutationObserver(watch);
  mo.observe(root === document ? document.body : root, { childList: true, subtree: true });

  return () => {
    window.removeEventListener('scroll', onScrollSync);
    mo.disconnect();
    io.disconnect();
  };
}

/** Signature Scrolltide moment #1: Hero depth & subtle cinematic exit. */
function initHeroStage(): void {
  const hero = document.getElementById('inicio');
  if (!hero) return;
  const media = hero.querySelector<HTMLElement>('[data-hero-media]');
  const copy = hero.querySelector<HTMLElement>('[data-hero-copy]');
  const scrollHint = hero.querySelector<HTMLElement>('[data-hero-cue]');
  if (!media && !copy) return;

  driveViewport(hero, (_p, rect) => {
    // Only animate as the hero scrolls upward out of the top of the viewport (0 at top -> 1 when gone)
    const out = clamp(-rect.top / Math.max(1, rect.height));
    const eased = easeOutCubic(out);

    if (media) {
      if (reducedMotion) {
        media.style.transform = '';
      } else {
        const y = lerp(0, 14, out);
        const scale = lerp(1, 1.11, eased);
        media.style.transform = `translate3d(0, ${y}%, 0) scale(${scale})`;
      }
    }
    if (copy) {
      if (reducedMotion) {
        copy.style.transform = '';
        copy.style.opacity = '1';
      } else {
        copy.style.transform = `translate3d(0, ${-out * 42}px, 0)`;
        copy.style.opacity = String(clamp(1 - range(out, 0.35, 0.92)));
      }
    }
    if (scrollHint) {
      scrollHint.style.opacity = String(clamp(1 - range(out, 0.02, 0.16)));
    }
  });
}

/** Signature Scrolltide moment #2: Pinned sideways reel for La Locura Bar real gallery (patterns/reel.md). */
function initGaleriaReel(): void {
  const stage = document.getElementById('galeria');
  if (!stage) return;
  const track = stage.querySelector<HTMLElement>('[data-reel-track]');
  const cards = Array.from(stage.querySelectorAll<HTMLElement>('[data-reel-card]'));
  const imgs = cards.map((c) => c.querySelector<HTMLElement>('[data-reel-img]'));
  const bar = stage.querySelector<HTMLElement>('[data-reel-bar]');
  const nowEl = stage.querySelector<HTMLElement>('[data-reel-now]');
  const captionEl = stage.querySelector<HTMLElement>('[data-reel-caption]');

  if (!track || !cards.length) return;

  let currentIdx = -1;

  drive(stage, (p) => {
    const vw = window.innerWidth;
    const isMobile = vw < 1024;
    const focusRatio = isMobile ? 0.5 : 0.62;
    const k = range(p, 0.04, 0.96);

    // Distance so the first card starts comfortably framed and the last card reaches the focus zone cleanly
    const endMargin = isMobile ? vw * 0.14 : vw * 0.08;
    const travel = Math.max(0, track.offsetLeft + track.scrollWidth - vw + endMargin);
    track.style.transform = `translate3d(${-k * travel}px, 0, 0)`;

    let nearest = 0;
    let best = Infinity;
    const rects = cards.map((c) => c.getBoundingClientRect());

    rects.forEach((r, i) => {
      const center = r.left + r.width / 2;
      const off = (center - vw * focusRatio) / vw;
      const a = clamp(Math.abs(off) * (isMobile ? 1.35 : 1.55));
      cards[i].style.opacity = String(1 - a * 0.52);
      cards[i].style.transform = `scale(${1 - a * 0.065})`;

      const img = imgs[i];
      if (img) {
        if (reducedMotion) {
          img.style.transform = 'scale(1.02)';
        } else {
          img.style.transform = `translate3d(${off * -48}px, 0, 0) scale(1.14)`;
        }
      }

      if (Math.abs(off) < best) {
        best = Math.abs(off);
        nearest = i;
      }
    });

    if (bar) {
      bar.style.transform = `scaleX(${Math.max(0.06, k)})`;
    }

    if (nearest !== currentIdx) {
      currentIdx = nearest;
      if (nowEl) {
        nowEl.textContent = String(nearest + 1).padStart(2, '0');
      }
      if (captionEl) {
        const label = cards[nearest]?.dataset.reelLabel ?? '';
        captionEl.textContent = label;
      }
    }
  });
}

/** Subtle scroll-linked parallax on street-editorial decorative accents and background photos. */
function initParallaxAccents(): void {
  if (reducedMotion) return;
  const items = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));
  if (!items.length) return;

  // Group by closest section so each section drives its own accents cleanly
  const bySection = new Map<HTMLElement, Array<{ el: HTMLElement; speed: number; axis: 'y' | 'x' }>>();

  items.forEach((el) => {
    const section = el.closest<HTMLElement>('section, footer') ?? el.parentElement;
    if (!section) return;
    const speed = Number(el.dataset.parallax ?? '24');
    const axis = el.dataset.parallaxAxis === 'x' ? 'x' : 'y';
    const list = bySection.get(section) ?? [];
    list.push({ el, speed, axis });
    bySection.set(section, list);
  });

  bySection.forEach((targets, section) => {
    driveViewport(section, (p) => {
      const centered = p - 0.5; // -0.5 -> +0.5
      for (const { el, speed, axis } of targets) {
        const delta = centered * speed;
        el.style.transform =
          axis === 'x'
            ? `translate3d(${delta.toFixed(2)}px, 0, 0)`
            : `translate3d(0, ${delta.toFixed(2)}px, 0)`;
      }
    });
  });
}

/** Scroll-progress hairline + live active nav link in TopBar driven by the single rAF loop. */
function initHeaderTelemetry(): void {
  const header = document.getElementById('header-global');
  const progressBar = document.querySelector<HTMLElement>('[data-scroll-progress]');
  const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]'));
  // El orden del menú no coincide con el de la página (FAQ va después de Ubicación en el menú,
  // y Reservas no está en el menú). Se recorren TODAS las secciones en orden del documento y
  // cada una se asocia al enlace del menú que le corresponde; Reservas no tiene enlace, así que
  // mientras está en pantalla no se marca ninguno.
  const SECTION_TO_NAV: Record<string, string> = {
    inicio: 'inicio',
    esencia: 'inicio',
    galeria: 'inicio',
    experiencias: 'experiencias',
    carta: 'carta',
    calculadora: 'calculadora',
    reservas: '',
    preguntas: 'preguntas',
    ubicacion: 'ubicacion',
    footer: 'ubicacion',
  };
  const sections = Object.keys(SECTION_TO_NAV)
    .map((id) => ({ id, nav: SECTION_TO_NAV[id], el: document.getElementById(id) }))
    .filter((entry): entry is { id: string; nav: string; el: HTMLElement } => entry.el !== null)
    .sort((x, y) => (x.el.compareDocumentPosition(y.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));

  let lastProgress = -1;
  let lastScrolled = false;
  let activeId = '';

  const update = () => {
    const y = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const p = clamp(y / maxScroll);

    if (progressBar && Math.abs(p - lastProgress) >= 0.0005) {
      lastProgress = p;
      progressBar.style.transform = `scaleX(${p})`;
    }

    const scrolled = y > 40;
    if (header && scrolled !== lastScrolled) {
      lastScrolled = scrolled;
      header.dataset.scrolled = scrolled ? 'true' : 'false';
    }

    if (sections.length) {
      // Línea de lectura justo debajo del header fijo (80 px) y del margen de las anclas.
      const probe = Math.max(96, window.innerHeight * 0.3);
      let current = sections[0]?.nav ?? '';
      for (const { nav, el } of sections) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probe) {
          current = nav;
        }
      }
      // Al llegar al fondo de la página, la última sección (footer → Ubicación) manda.
      const atBottom = y + window.innerHeight >= document.documentElement.scrollHeight - 2;
      if (atBottom && sections.length) current = sections[sections.length - 1].nav;
      if (current !== activeId) {
        activeId = current;
        navLinks.forEach((link) => {
          const isMatch = activeId !== '' && link.getAttribute('href') === `#${activeId}`;
          link.dataset.active = isMatch ? 'true' : 'false';
          if (isMatch) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      }
    }
  };

  update();
  onFrame(update);
}

/** Smooth Lenis navigation for in-page anchors (keeping #reserve -> #reservas alias intact). */
function initAnchorLinks(): void {
  document.addEventListener('click', (event) => {
    const target = event.target as HTMLElement | null;
    const link = target?.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link) return;
    const rawHref = link.getAttribute('href');
    if (!rawHref || rawHref === '#') return;
    const resolved = rawHref.toLowerCase() === '#reserve' ? '#reservas' : rawHref;
    const dest = document.querySelector<HTMLElement>(resolved);
    if (!dest) return;
    event.preventDefault();
    scrollToTarget(dest);
    try {
      history.replaceState(history.state, '', location.pathname + location.search + resolved);
    } catch {
      // ignore history errors in sandboxed iframes
    }
  });
}

export function startScrollExperience(): void {
  if (started) return;
  started = true;

  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reducedMotion) {
    lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      autoRaf: false,
    });
  }

  let raf = 0;
  const loop = (time: number) => {
    lenis?.raf(time);
    subscribers.forEach((fn) => fn(time));
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);

  watchReveals(document);
  initHeroStage();
  initGaleriaReel();
  initParallaxAccents();
  initHeaderTelemetry();
  initAnchorLinks();

  // Pause Lenis while the mobile menu drawer locks body scroll
  window.addEventListener('locura:menu-toggle', (e) => {
    const open = (e as CustomEvent<{ open: boolean }>).detail?.open;
    if (open) lenis?.stop();
    else lenis?.start();
  });

  window.addEventListener(
    'pagehide',
    () => {
      cancelAnimationFrame(raf);
      lenis?.destroy();
      lenis = null;
    },
    { once: true },
  );
}
