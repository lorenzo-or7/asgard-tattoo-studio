import { useMemo, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { artistName, featuredIds, styleLabel, styles, thumb, works, type ArtistId, type StyleId, type Work } from '../data/site';
import { useApp } from './AppContext';

type ArtistFilter = 'all' | ArtistId;

const artistFilters: { id: ArtistFilter; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'christiano', label: 'Christiano' },
  { id: 'sylvie', label: 'Sylvie' },
];

export function WorkTile({ work, onOpen, index }: { work: Work; onOpen: () => void; index: number }) {
  const by = work.artist ? artistName(work.artist) : 'Trabalho Asgard';
  return (
    <li className="work" style={{ ['--i' as string]: index }}>
      <button type="button" className="work__btn" onClick={onOpen} aria-label={`Ampliar: ${work.title}, ${by}`}>
        <span className="work__media" style={{ aspectRatio: `${work.w} / ${work.h}` }}>
          <img src={thumb(work.src)} alt={work.alt} width={720} height={Math.round((720 * work.h) / work.w)} loading="lazy" decoding="async" />
        </span>
        <span className="work__meta">
          <span className="work__title">{work.title}</span>
          <span className="work__tags caps">
            {work.styles.map(styleLabel).join(' · ')}
            <span className="work__by">{work.styles.length ? ' — ' : ''}{by}</span>
          </span>
        </span>
      </button>
    </li>
  );
}

export default function Portfolio() {
  const { openLightbox } = useApp();
  const [style, setStyle] = useState<StyleId | 'all'>('all');
  const [artist, setArtist] = useState<ArtistFilter>('all');
  const [expanded, setExpanded] = useState(false);

  const filtered = useMemo(
    () =>
      works.filter(
        (w) =>
          (style === 'all' || w.styles.includes(style)) &&
          (artist === 'all' || w.artist === artist)
      ),
    [style, artist]
  );

  const filtering = style !== 'all' || artist !== 'all';
  const featured = useMemo(() => featuredIds.map((id) => works.find((w) => w.id === id)!).filter(Boolean), []);
  const visible = filtering || expanded ? filtered : featured;

  const countFor = (id: StyleId | 'all') =>
    works.filter(
      (w) =>
        (id === 'all' || w.styles.includes(id)) &&
        (artist === 'all' || w.artist === artist)
    ).length;

  return (
    <section id="portfolio" className="section portfolio" aria-labelledby="portfolio-title">
      <div className="wrap">
        <header className="section-head">
          <p className="eyebrow">Portfólio</p>
          <div className="section-head__row">
            <h2 id="portfolio-title" className="h2">
              <span className="line-mask"><span>Arte que carrega</span></span>{' '}
              <span className="line-mask"><span style={{ ['--d' as string]: '90ms' }}><em>identidade.</em></span></span>
            </h2>
            <p className="lede" data-reveal>
              Uma seleção dos trabalhos feitos na Asgard. Os estilos abaixo são uma classificação visual para facilitar a
              busca; o desenho de cada peça é sempre feito para quem vai usá-la.
            </p>
          </div>
        </header>

        <div className="filters" role="group" aria-label="Filtrar trabalhos">
          <div className="filters__row">
            <span className="caps muted filters__label" id="f-style">Estilo</span>
            <ul className="filters__list" aria-labelledby="f-style">
              {(['all', ...styles.map((s) => s.id)] as (StyleId | 'all')[]).map((id) => {
                const n = countFor(id);
                return (
                  <li key={id}>
                    <button
                      type="button"
                      className="filter"
                      aria-pressed={style === id}
                      disabled={n === 0}
                      onClick={() => setStyle(id)}
                    >
                      {id === 'all' ? 'Todos' : styleLabel(id)}
                      <sup>{n}</sup>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="filters__row">
            <span className="caps muted filters__label" id="f-artist">Artista</span>
            <ul className="filters__list" aria-labelledby="f-artist">
              {artistFilters.map((a) => (
                <li key={a.id}>
                  <button
                    type="button"
                    className="filter"
                    aria-pressed={artist === a.id}
                    onClick={() => {
                      setArtist(a.id);
                      if (style !== 'all') {
                        const still = works.some(
                          (w) => w.styles.includes(style) && (a.id === 'all' || w.artist === a.id)
                        );
                        if (!still) setStyle('all');
                      }
                    }}
                  >
                    {a.label}
                    <sup>{works.filter((w) => (style === 'all' || w.styles.includes(style)) && (a.id === 'all' || w.artist === a.id)).length}</sup>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {visible.length} {visible.length === 1 ? 'trabalho exibido' : 'trabalhos exibidos'}
        </p>

        <ul className="works" key={`${style}-${artist}-${expanded}`}>
          {visible.map((w, i) => (
            <WorkTile key={w.id} work={w} index={i} onOpen={() => openLightbox(visible, i)} />
          ))}
        </ul>

        <div className="portfolio__foot">
          {!filtering && (
            <button type="button" className="btn btn--line" onClick={() => setExpanded((v) => !v)} aria-expanded={expanded}>
              {expanded ? 'Mostrar seleção' : `Ver todos os ${works.length} trabalhos`}
              <ArrowDown strokeWidth={1.8} style={{ transform: expanded ? 'rotate(180deg)' : undefined }} />
            </button>
          )}
          {filtering && (
            <button type="button" className="btn btn--text" onClick={() => { setStyle('all'); setArtist('all'); }}>
              <span>Limpar filtros</span>
            </button>
          )}
          <a href="#planejar" className="btn btn--text">
            <span>Tem uma ideia? Planeje sua tatuagem</span>
            <ArrowUpRight strokeWidth={1.8} />
          </a>
        </div>
      </div>
    </section>
  );
}
