import { useCallback, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import ProfileCard from '../vendor/react-bits/ProfileCard/ProfileCard';
import { artists, asset, styleLabel, thumb, works, type Artist } from '../data/site';
import { useFocusTrap, useScrollLock, useThemeValue } from '../hooks';
import { useApp } from './AppContext';
import { IconInstagram } from './Icons';
import { WorkTile } from './Portfolio';

function ArtistBlock({ artist, index }: { artist: Artist; index: number }) {
  const { planWith, openArtist, openLightbox } = useApp();
  const theme = useThemeValue();
  const own = works.filter((w) => w.artist === artist.id);

  return (
    <article className="artist" data-reveal style={{ ['--d' as string]: `${index * 120}ms` }} aria-labelledby={`artist-${artist.id}`}>
      <div className="artist__card">
        <ProfileCard
          avatarUrl={asset(artist.portrait)}
          avatarAlt={artist.portraitAlt}
          name={artist.name}
          title={artist.specialties.join(' · ')}
          handle={artist.handle}
          status={artist.experience}
          statusColor="#b8976a"
          contactText="Instagram"
          onContactClick={() => window.open(artist.instagram, '_blank', 'noopener,noreferrer')}
          theme={theme}
          radius={4}
          holo={0.32}
          glare={0.32}
          tiltStrength={9}
          parallax={7}
          className="artist__pc"
        />
      </div>

      <div className="artist__info">
        <h3 id={`artist-${artist.id}`} className="sr-only">
          {artist.name}
        </h3>
        <dl className="artist__dl">
          <div>
            <dt className="caps muted">Experiência</dt>
            <dd>{artist.experience}</dd>
          </div>
          <div>
            <dt className="caps muted">Especialidades</dt>
            <dd>{artist.specialties.join(', ')}</dd>
          </div>
        </dl>

        <ul className="artist__strip" aria-label={`Prévia do portfólio de ${artist.firstName}`}>
          {own.slice(0, 4).map((w, i) => (
            <li key={w.id}>
              <button type="button" onClick={() => openLightbox(own, i)} aria-label={`Ampliar: ${w.title}`}>
                <img src={thumb(w.src)} alt={w.alt} width={720} height={Math.round((720 * w.h) / w.w)} loading="lazy" />
              </button>
            </li>
          ))}
        </ul>

        <div className="artist__actions">
          <button type="button" className="btn btn--line" onClick={() => openArtist(artist.id)}>
            Ver portfólio
          </button>
          <button type="button" className="btn btn--solid" onClick={() => planWith({ artist: artist.id })}>
            Agendar com {artist.firstName}
            <ArrowUpRight strokeWidth={1.8} />
          </button>
        </div>
      </div>
    </article>
  );
}

function ArtistPanel() {
  const { artistPanel, openArtist, openLightbox, lightbox, planWith } = useApp();
  const ref = useRef<HTMLDivElement>(null);
  const open = !!artistPanel;
  const close = useCallback(() => openArtist(null), [openArtist]);
  useFocusTrap(ref, open, close, !!lightbox);
  useScrollLock(open);
  const artist = artists.find((a) => a.id === artistPanel);
  if (!artist) return null;
  const own = works.filter((w) => w.artist === artist.id);
  const stylesOf = Array.from(new Set(own.flatMap((w) => w.styles))).map(styleLabel);

  return (
    <div className="panel" role="dialog" aria-modal="true" aria-labelledby="panel-title" ref={ref}>
      <div className="panel__backdrop" onClick={close} aria-hidden="true" />
      <div className="panel__sheet">
        <header className="panel__head">
          <div>
            <p className="caps muted">Portfólio individual</p>
            <h2 id="panel-title" className="display panel__title">
              {artist.name}
            </h2>
            <p className="panel__sub">
              {artist.experience} · {artist.specialties.join(', ')}
            </p>
          </div>
          <button type="button" className="icon-btn" onClick={close} aria-label="Fechar portfólio" data-autofocus>
            <X size={20} strokeWidth={1.6} />
          </button>
        </header>
        <ul className="works works--panel">
          {own.map((w, i) => (
            <WorkTile key={w.id} work={w} index={i} onOpen={() => openLightbox(own, i)} />
          ))}
        </ul>
        <footer className="panel__foot">
          <p className="muted">Estilos neste portfólio: {stylesOf.join(', ')}.</p>
          <div className="panel__actions">
            <a className="btn btn--line" href={artist.instagram} target="_blank" rel="noopener noreferrer">
              <IconInstagram size={16} />
              @{artist.handle}
            </a>
            <button type="button" className="btn btn--solid" onClick={() => planWith({ artist: artist.id })}>
              Agendar com {artist.firstName}
              <ArrowUpRight strokeWidth={1.8} />
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default function Artists() {
  return (
    <section id="artistas" className="section artists" aria-labelledby="artistas-title">
      <div className="wrap">
        <header className="section-head">
          <p className="eyebrow">Artistas</p>
          <div className="section-head__row">
            <h2 id="artistas-title" className="h2">
              <span className="line-mask"><span>Duas mãos,</span></span>{' '}
              <span className="line-mask"><span style={{ ['--d' as string]: '90ms' }}><em>dois traços.</em></span></span>
            </h2>
            <p className="lede" data-reveal>
              Do nórdico monumental ao traço fino. Conheça quem desenha e tatua na Asgard e escolha o traço que conversa
              com a sua ideia.
            </p>
          </div>
        </header>
        <div className="artists__grid">
          {artists.map((a, i) => (
            <ArtistBlock key={a.id} artist={a} index={i} />
          ))}
        </div>
      </div>
      <ArtistPanel />
    </section>
  );
}
