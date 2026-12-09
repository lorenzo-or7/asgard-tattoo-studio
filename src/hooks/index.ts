import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import { weekHours } from '../data/site';

/** Observa os [data-reveal] e .line-mask da página (inclusive os montados depois) e aplica .is-in uma única vez. */
export function useRevealAll() {
  useEffect(() => {
    const SEL = '[data-reveal]:not(.is-in), .line-mask:not(.is-in)';
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll(SEL).forEach((el) => el.classList.add('is-in'));
      return;
    }
    let proxies: Map<Element, Element[]>;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (proxies.get(e.target) ?? [e.target]).forEach((t) => t.classList.add('is-in'));
            proxies.delete(e.target);
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    );
    // Elementos com clip-path total não geram interseção: observa o pai no lugar deles.
    proxies = new Map<Element, Element[]>();
    const scan = () =>
      document.querySelectorAll(SEL).forEach((el) => {
        if (el.getAttribute('data-reveal') === 'mask' && el.parentElement) {
          const p = el.parentElement;
          const list = proxies.get(p) ?? [];
          if (!list.includes(el)) list.push(el);
          proxies.set(p, list);
          io.observe(p);
        } else io.observe(el);
      });
    scan();
    let pending = 0;
    const mo = new MutationObserver(() => {
      if (!pending) pending = requestAnimationFrame(() => { pending = 0; scan(); });
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(pending);
    };
  }, []);
}

export type Theme = 'dark' | 'light';
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'
  );
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', theme === 'light' ? '#E8E2D8' : '#151311');
    try {
      localStorage.setItem('asgard-theme', theme);
    } catch {
      /* armazenamento indisponível: tema vale só nesta visita */
    }
  }, [theme]);
  const toggle = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), []);
  return { theme, toggle };
}

/** Seção ativa para o menu. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.2, 0.5] }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids]);
  return active;
}

/** Hora atual em America/Sao_Paulo (dia da semana e minutos). */
function saoPauloNow() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  return { day, minutes: Number(get('hour')) * 60 + Number(get('minute')) };
}

export type OpenState = { open: boolean; day: number; label: string };
export function useOpenNow(): OpenState {
  const compute = (): OpenState => {
    const { day, minutes } = saoPauloNow();
    const today = weekHours[day];
    if (today && minutes >= today.open && minutes < today.close) {
      const h = Math.floor(today.close / 60);
      return { open: true, day, label: `Aberto agora · até ${h}h` };
    }
    // próxima abertura
    for (let i = 0; i < 8; i++) {
      const d = (day + i) % 7;
      const hrs = weekHours[d];
      if (!hrs) continue;
      if (i === 0 && minutes >= hrs.open) continue;
      const when = i === 0 ? 'hoje' : i === 1 ? 'amanhã' : ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'][d];
      return { open: false, day, label: `Fechado agora · abre ${when} às ${hrs.open / 60}h` };
    }
    return { open: false, day, label: 'Fechado agora' };
  };
  const [state, setState] = useState(compute);
  useEffect(() => {
    const id = window.setInterval(() => setState(compute()), 60_000);
    return () => window.clearInterval(id);
  }, []);
  return state;
}

/** Trava o scroll do body enquanto um painel está aberto. */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const prev = document.body.style.overflow;
    const sbw = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    document.body.style.paddingRight = sbw ? `${sbw}px` : '';
    return () => {
      document.body.style.overflow = prev;
      document.body.style.paddingRight = '';
    };
  }, [locked]);
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Prende o foco dentro do container, fecha com Escape e devolve o foco ao sair. */
export function useFocusTrap(ref: RefObject<HTMLElement | null>, active: boolean, onClose: () => void, paused = false) {
  const pausedRef = useRef(paused);
  pausedRef.current = paused;
  useEffect(() => {
    if (!active) return;
    const previous = document.activeElement as HTMLElement | null;
    const node = ref.current;
    const first = node?.querySelector<HTMLElement>('[data-autofocus]') ?? node?.querySelector<HTMLElement>(FOCUSABLE);
    first?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (pausedRef.current) return;
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !node) return;
      const items = Array.from(node.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const a = items[0];
      const z = items[items.length - 1];
      if (e.shiftKey && document.activeElement === a) {
        e.preventDefault();
        z.focus();
      } else if (!e.shiftKey && document.activeElement === z) {
        e.preventDefault();
        a.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      previous?.focus?.({ preventScroll: true });
    };
  }, [active, ref, onClose]);
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Lê o tema atual do <html> e acompanha mudanças feitas pelo seletor do cabeçalho. */
export function useThemeValue(): Theme {
  const read = () => (document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark') as Theme;
  const [t, setT] = useState<Theme>(read);
  useEffect(() => {
    const mo = new MutationObserver(() => setT(read()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => mo.disconnect();
  }, []);
  return t;
}
