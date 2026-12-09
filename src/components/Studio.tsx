import { ArrowUpRight, MapPin } from 'lucide-react';
import { fullAddress, studio, studioPhotos, thumb, asset } from '../data/site';

const captions = ['A entrada, na Comendador Araújo', 'As estações de trabalho', 'Outra vista do salão', 'Detalhes da casa', 'A recepção'];

type Ph = (typeof studioPhotos)[number];
function Photo({ p, i, cls }: { p: Ph; i: number; cls: string }) {
  return (
    <figure className={`studio__ph ${cls}`}>
      <div className="studio__frame" data-reveal="mask" style={{ ['--d' as string]: `${(i % 3) * 90}ms` }}>
        <img
          src={cls === 'studio__ph--hero' ? asset(p.src) : thumb(p.src)}
          alt={p.alt}
          width={p.w}
          height={p.h}
          loading="lazy"
          decoding="async"
        />
      </div>
      <figcaption className="caps muted">{captions[i]}</figcaption>
    </figure>
  );
}

export default function Studio() {
  const [fachada, est1, est2, deco, recep] = studioPhotos;
  return (
    <section id="estudio" className="section studio" aria-labelledby="estudio-title">
      <div className="wrap studio__grid">
        <Photo p={fachada} i={0} cls="studio__ph--hero" />

        <div className="studio__text">
          <p className="eyebrow eyebrow--short">Conheça o estúdio</p>
          <h2 id="estudio-title" className="h2">
            <span className="line-mask"><span>Um salão com</span></span>{' '}
            <span className="line-mask"><span style={{ ['--d' as string]: '90ms' }}><em>alma medieval.</em></span></span>
          </h2>
          <p className="lede" data-reveal>
            Crânios, chifres, quadros e madeira dividem espaço com as estações de trabalho. O ambiente é descontraído (nas
            avaliações, clientes lembram da boa música, do rock e do café) e o atendimento é personalizado, do primeiro
            rascunho ao último traço.
          </p>
          <blockquote className="studio__quote" data-reveal>
            <p>“Espaço impecável, e profissionais extremamente talentosos e simpáticos.”</p>
            <cite className="caps muted">Paulo Ricardo, avaliação no Google</cite>
          </blockquote>
          <div className="studio__visit" data-reveal>
            <p className="studio__addr">
              <MapPin size={16} strokeWidth={1.6} aria-hidden="true" />
              <span>{fullAddress}</span>
            </p>
            <div className="studio__ctas">
              <a className="btn btn--solid" href={studio.links.directions} target="_blank" rel="noopener noreferrer">
                Visite a Asgard
                <ArrowUpRight strokeWidth={1.8} />
              </a>
              <a className="btn btn--text" href="#contato">
                <span>Horários e mapa</span>
              </a>
            </div>
          </div>
        </div>

        <div className="studio__row">
          <Photo p={est1} i={1} cls="studio__ph--a" />
          <Photo p={deco} i={3} cls="studio__ph--b" />
          <Photo p={est2} i={2} cls="studio__ph--c" />
          <Photo p={recep} i={4} cls="studio__ph--d" />
        </div>
      </div>
    </section>
  );
}
