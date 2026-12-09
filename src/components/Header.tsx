import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Moon, Sun, X } from 'lucide-react';
import { useActiveSection, useFocusTrap, useScrollLock, useTheme } from '../hooks';
import { studio, waLink } from '../data/site';
import { IconInstagram, IconWhatsApp } from './Icons';

export const NAV = [
  { id: 'inicio', label: 'Início' },
  { id: 'portfolio', label: 'Portfólio' },
  { id: 'artistas', label: 'Artistas' },
  { id: 'estudio', label: 'Estúdio' },
  { id: 'cuidados', label: 'Cuidados' },
  { id: 'avaliacoes', label: 'Avaliações' },
  { id: 'contato', label: 'Contato' },
];
const IDS = NAV.map((n) => n.id);

export default function Header() {
  const { theme, toggle } = useTheme();
  const active = useActiveSection(IDS);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useFocusTrap(panelRef, open, close);
  useScrollLock(open);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1180px)');
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const themeLabel = theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro';

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="site-header__bar wrap">
        <a href="#inicio" className="brand" aria-label="Asgard Tattoo Studio, voltar ao início">
          <img src={`${import.meta.env.BASE_URL}icons/brasao-160.webp`} alt="" width={44} height={44} />
          <span className="brand__word">
            <span className="brand__name">Asgard</span>
            <span className="brand__sub">Tattoo Studio</span>
          </span>
        </a>

        <nav className="site-nav" aria-label="Principal">
          <ul>
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} aria-current={active === n.id ? 'true' : undefined}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <button type="button" className="icon-btn" onClick={toggle} aria-label={themeLabel} title={themeLabel}>
            {theme === 'dark' ? <Sun size={18} strokeWidth={1.6} /> : <Moon size={18} strokeWidth={1.6} />}
          </button>
          <a href="#planejar" className="btn btn--solid btn--sm site-header__cta">
            Orçamento
            <ArrowUpRight strokeWidth={1.8} />
          </a>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="menu-movel"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="menu-btn__label">{open ? 'Fechar' : 'Menu'}</span>
            <span className="menu-btn__lines" aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
      </div>

      <div
        id="menu-movel"
        ref={panelRef}
        className="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu de navegação"
        hidden={!open}
      >
        <div className="mobile-menu__top wrap">
          <span className="caps muted">Navegação</span>
          <button type="button" className="icon-btn" onClick={close} aria-label="Fechar menu">
            <X size={20} strokeWidth={1.6} />
          </button>
        </div>
        <nav className="mobile-menu__nav wrap" aria-label="Menu">
          <ul>
            {NAV.map((n, i) => (
              <li key={n.id} style={{ ['--d' as string]: `${60 + i * 45}ms` }}>
                <a href={`#${n.id}`} onClick={close} aria-current={active === n.id ? 'true' : undefined}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mobile-menu__foot wrap">
          <a href="#planejar" className="btn btn--solid" onClick={close}>
            Planeje sua tatuagem
            <ArrowUpRight strokeWidth={1.8} />
          </a>
          <div className="mobile-menu__social">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp do estúdio">
              <IconWhatsApp size={20} />
            </a>
            <a href={studio.links.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram do estúdio">
              <IconInstagram size={20} />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
