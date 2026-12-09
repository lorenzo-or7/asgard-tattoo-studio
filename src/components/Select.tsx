import { useEffect, useId, useRef, useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';

export type Option<T extends string> = { value: T; label: string };

type Props<T extends string> = {
  label: string;
  value: T | '';
  options: Option<T>[];
  placeholder?: string;
  onChange: (v: T) => void;
  hint?: string;
};

/**
 * Dropdown autoral com padrão listbox (WAI-ARIA): setas, Home/End, Enter/Espaço, Escape e busca por letra.
 * Abre para baixo ou para cima conforme o espaço livre, nunca sob a navbar fixa, com altura máxima e rolagem interna.
 */
export default function Select<T extends string>({ label, value, options, placeholder = 'Selecione', onChange, hint }: Props<T>) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [up, setUp] = useState(false);
  const [maxH, setMaxH] = useState(300);
  const [active, setActive] = useState(() => Math.max(0, options.findIndex((o) => o.value === value)));
  const rootRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: '', t: 0 });
  const current = options.find((o) => o.value === value);

  const place = () => {
    const r = btnRef.current?.getBoundingClientRect();
    if (!r) return;
    const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 72;
    const below = window.innerHeight - r.bottom - 12;
    const above = r.top - header - 12;
    const want = Math.min(300, options.length * 44 + 12);
    const goUp = below < want && above > below;
    setUp(goUp);
    setMaxH(Math.max(140, Math.floor(goUp ? above : below)));
  };

  const openList = () => {
    place();
    setActive(Math.max(0, options.findIndex((o) => o.value === value)));
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onResize = () => place();
    document.addEventListener('pointerdown', onDoc);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('pointerdown', onDoc);
      window.removeEventListener('resize', onResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (open) listRef.current?.querySelector<HTMLElement>(`[data-i="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [open, active]);

  const choose = (i: number) => {
    onChange(options[i].value);
    setOpen(false);
    btnRef.current?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = options.length - 1;
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        if (!open) openList();
        else setActive((a) => Math.min(last, a + 1));
        break;
      case 'ArrowUp':
        e.preventDefault();
        if (!open) openList();
        else setActive((a) => Math.max(0, a - 1));
        break;
      case 'Home':
        if (open) { e.preventDefault(); setActive(0); }
        break;
      case 'End':
        if (open) { e.preventDefault(); setActive(last); }
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        if (open) choose(active);
        else openList();
        break;
      case 'Escape':
        if (open) {
          e.preventDefault();
          e.stopPropagation();
          setOpen(false);
        }
        break;
      case 'Tab':
        setOpen(false);
        break;
      default:
        if (e.key.length === 1 && /\S/.test(e.key)) {
          const now = Date.now();
          typed.current.text = now - typed.current.t > 700 ? e.key : typed.current.text + e.key;
          typed.current.t = now;
          const q = typed.current.text.toLowerCase();
          const i = options.findIndex((o) => o.label.toLowerCase().startsWith(q));
          if (i >= 0) {
            setActive(i);
            if (!open) {
              place();
              setOpen(true);
            }
          }
        }
    }
  };

  return (
    <div ref={rootRef} className={`select${open ? ' is-open' : ''}${up ? ' is-up' : ''}`}>
      <span className="field__label" id={`${id}-l`}>
        {label}
      </span>
      <div className="select__control">
        <button
          ref={btnRef}
          type="button"
          className="select__btn"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-labelledby={`${id}-l ${id}-v`}
          aria-activedescendant={open ? `${id}-o${active}` : undefined}
          onClick={() => (open ? setOpen(false) : openList())}
          onKeyDown={onKeyDown}
        >
          <span id={`${id}-v`} className={current ? '' : 'muted'}>
            {current?.label ?? placeholder}
          </span>
          <span className="select__chev" aria-hidden="true">
            <ChevronDown size={17} strokeWidth={1.6} />
          </span>
        </button>
        <ul
          id={`${id}-list`}
          ref={listRef}
          role="listbox"
          aria-labelledby={`${id}-l`}
          className="select__list"
          hidden={!open}
          style={{ ['--list-max' as string]: `${maxH}px` }}
        >
          {options.map((o, i) => (
            <li
              key={o.value}
              id={`${id}-o${i}`}
              data-i={i}
              role="option"
              aria-selected={o.value === value}
              className={i === active ? 'is-active' : ''}
              onPointerMove={() => setActive(i)}
              onClick={() => choose(i)}
            >
              <span>{o.label}</span>
              {o.value === value && <Check size={16} strokeWidth={1.8} aria-hidden="true" />}
            </li>
          ))}
        </ul>
      </div>
      {hint && <span className="field__hint">{hint}</span>}
    </div>
  );
}
