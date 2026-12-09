import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { reviews, studio } from '../data/site';
import { IconGoogle, Stars } from './Icons';

/** Carrossel editorial controlado pelo usuário: sem autoplay, rolagem nativa com snap, setas e teclado. */
export default function Reviews() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const [pos, setPos] = useState(1);

  const measure = useCallback(() => {
    const t = trackRef.current;
    if (!t) return;
    setEdge({ start: t.scrollLeft < 8, end: t.scrollLeft + t.clientWidth > t.scrollWidth - 8 });
    const first = t.querySelector<HTMLElement>('li');
    if (first) setPos(Math.min(reviews.length, Math.round(t.scrollLeft / (first.offsetWidth + 24)) + 1));
  }, []);

  useEffect(() => {
    const t = trackRef.current;
    if (!t) return;
    measure();
    t.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      t.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
    };
  }, [measure]);

  const move = (dir: 1 | -1) => {
    const t = trackRef.current;
    const first = t?.querySelector<HTMLElement>('li');
    if (!t || !first) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    t.scrollBy({ left: dir * (first.offsetWidth + 24), behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <section id="avaliacoes" className="section reviews" aria-labelledby="avaliacoes-title">
      <div className="wrap">
        <div className="reviews__head">
          <div className="reviews__score" data-reveal>
            <p className="eyebrow eyebrow--short">Avaliações</p>
            <h2 id="avaliacoes-title" className="reviews__big display">
              <span className="sr-only">Nota </span>
              {studio.rating.score}
              <span className="reviews__on"> no Google</span>
            </h2>
            <div className="reviews__stars">
              <Stars size={20} />
              <span className="sr-only">5 de 5 estrelas</span>
            </div>
            <p className="reviews__count">
              <IconGoogle size={18} />
              <span>
                <strong>{studio.rating.count} avaliações</strong> no perfil do Google
              </span>
            </p>
            <p className="field__hint">Nota e total conforme o perfil em {studio.rating.capturedAt}.</p>
            <a className="btn btn--line" href={studio.links.maps} target="_blank" rel="noopener noreferrer">
              Ver avaliações no Google
              <ArrowUpRight strokeWidth={1.8} />
            </a>
          </div>

          <div className="reviews__carousel">
            <div className="reviews__controls">
              <p className="caps muted" aria-live="polite">
                {String(pos).padStart(2, '0')} / {String(reviews.length).padStart(2, '0')}
              </p>
              <div>
                <button type="button" className="icon-btn icon-btn--line" onClick={() => move(-1)} disabled={edge.start} aria-label="Avaliação anterior">
                  <ArrowLeft size={18} strokeWidth={1.6} />
                </button>
                <button type="button" className="icon-btn icon-btn--line" onClick={() => move(1)} disabled={edge.end} aria-label="Próxima avaliação">
                  <ArrowRight size={18} strokeWidth={1.6} />
                </button>
              </div>
            </div>
            <ul
              className="reviews__track"
              ref={trackRef}
              tabIndex={0}
              aria-label="Avaliações de clientes no Google. Use as setas do teclado para rolar."
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') { e.preventDefault(); move(1); }
                if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1); }
              }}
            >
              {reviews.map((r) => (
                <li key={r.name} className="review">
                  <figure>
                    <blockquote>
                      <p>“{r.text}”</p>
                    </blockquote>
                    <figcaption>
                      <span className="review__name">{r.name}</span>
                      <span className="caps muted">{r.excerpt ? 'Trecho · Google' : 'Google'}</span>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
            <p className="field__hint reviews__note">
              Trechos reproduzidos como publicados, sem correções; reticências indicam cortes. Nomes citados nas avaliações
              refletem a experiência de cada cliente.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
