import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { artistName, asset, styleLabel, waLink } from '../data/site';
import { useFocusTrap, useScrollLock } from '../hooks';
import { useApp } from './AppContext';
import { IconWhatsApp } from './Icons';

export default function Lightbox() {
  const { lightbox, closeLightbox, setLightboxIndex } = useApp();
  const ref = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState('50% 50%');
  const open = !!lightbox;
  useFocusTrap(ref, open, closeLightbox);
  useScrollLock(open);

  const list = lightbox?.list ?? [];
  const index = lightbox?.index ?? 0;
  const work = list[index];

  const go = useCallback(
    (dir: 1 | -1) => {
      if (!list.length) return;
      setZoom(false);
      setLightboxIndex((index + dir + list.length) % list.length);
    },
    [index, list.length, setLightboxIndex]
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, go]);

  // pré-carrega vizinhos
  useEffect(() => {
    if (!open || list.length < 2) return;
    [1, -1].forEach((d) => {
      const n = list[(index + d + list.length) % list.length];
      const img = new Image();
      img.src = asset(n.src);
    });
  }, [open, index, list]);

  // swipe
  const start = useRef<{ x: number; y: number } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse' || zoom) return;
    start.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const s = start.current;
    start.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - s.y)) go(dx < 0 ? 1 : -1);
  };

  if (!work) return null;
  const by = work.artist ? artistName(work.artist) : 'Trabalho Asgard';
  const stylesText = work.styles.map(styleLabel).join(', ');
  const msg = `Olá! Vi no site da Asgard o trabalho "${work.title}"${stylesText ? ` (${stylesText})` : ""} e quero uma tatuagem nesse estilo. Posso contar minha ideia?`;

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={`Trabalho: ${work.title}`} ref={ref}>
      <div className="lightbox__backdrop" onClick={closeLightbox} aria-hidden="true" />
      <div className="lightbox__frame">
        <div className="lightbox__bar">
          <span className="caps muted" aria-live="polite">
            {String(index + 1).padStart(2, '0')} / {String(list.length).padStart(2, '0')}
          </span>
          <div className="lightbox__tools">
            <button
              type="button"
              className="icon-btn"
              onClick={() => setZoom((z) => !z)}
              aria-pressed={zoom}
              aria-label={zoom ? 'Reduzir zoom' : 'Ampliar imagem'}
            >
              {zoom ? <ZoomOut size={18} strokeWidth={1.6} /> : <ZoomIn size={18} strokeWidth={1.6} />}
            </button>
            <button type="button" className="icon-btn" onClick={closeLightbox} aria-label="Fechar" data-autofocus>
              <X size={20} strokeWidth={1.6} />
            </button>
          </div>
        </div>

        <div className="lightbox__stage" onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
          <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={() => go(-1)} aria-label="Trabalho anterior">
            <ChevronLeft size={26} strokeWidth={1.4} />
          </button>
          <div
            className={`lightbox__img ${zoom ? 'is-zoom' : ''}`}
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
              setZoom((z) => !z);
            }}
          >
            <img
              key={work.id}
              src={asset(work.src)}
              alt={work.alt}
              width={work.w}
              height={work.h}
              style={{ transformOrigin: origin }}
              draggable={false}
            />
          </div>
          <button type="button" className="lightbox__nav lightbox__nav--next" onClick={() => go(1)} aria-label="Próximo trabalho">
            <ChevronRight size={26} strokeWidth={1.4} />
          </button>
        </div>

        <div className="lightbox__info">
          <div>
            <h2 className="lightbox__title display">{work.title}</h2>
            <p className="caps muted">
              {stylesText ? `${stylesText} — ${by}` : by}
            </p>
          </div>
          <a className="btn btn--solid" href={waLink(msg)} target="_blank" rel="noopener noreferrer">
            <IconWhatsApp size={16} />
            Quero uma tatuagem nesse estilo
            <ArrowUpRight strokeWidth={1.8} />
          </a>
        </div>
      </div>
    </div>
  );
}
