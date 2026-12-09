import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { asset, studio } from '../data/site';
import { prefersReducedMotion } from '../hooks';
import { Stars } from './Icons';
import Decor from './Decor';

const TEXT =
  'A Asgard é um estúdio de tatuagem autoral em Curitiba, com forte influência da cultura medieval e nórdica. Reunimos diferentes estilos artísticos, atendimento personalizado e um ambiente acolhedor para criar tatuagens únicas.';

/** Parágrafo que acende palavra por palavra quando entra na tela. O estado final é sempre o texto inteiro aceso. */
function LitText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      setOn(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const words = text.split(' ');
  return (
    <p ref={ref} className={on ? 'lit-text is-lit' : 'lit-text'}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={i} data-w style={{ ['--w' as string]: i }}>
            {w}{' '}
          </span>
        ))}
      </span>
    </p>
  );
}

export default function Manifesto() {
  return (
    <section className="section manifesto" aria-labelledby="manifesto-title">
      <div className="wrap">
        <div className="manifesto__head">
          <Decor name="machado" mode="photo" w={360} h={333} className="manifesto__axe" />
          <h2 id="manifesto-title" className="eyebrow manifesto__eyebrow">
            O estúdio
          </h2>
        </div>
        <div className="manifesto__grid">
          <div className="manifesto__body">
            <LitText text={TEXT} />
            <div className="manifesto__links" data-reveal>
              <a href="#artistas" className="btn btn--text">
                <span>Conheça os artistas</span>
                <ArrowDownRight strokeWidth={1.8} />
              </a>
              <a href="#estudio" className="btn btn--text">
                <span>Veja o espaço</span>
                <ArrowDownRight strokeWidth={1.8} />
              </a>
            </div>
          </div>

          <aside className="manifesto__seal" aria-label="A Asgard em resumo">
            <div className="manifesto__emblem" data-reveal>
              <figure className="manifesto__crest">
                <img
                  src={asset('identidade/asgard-brasao.webp')}
                  alt="Brasão da Asgard Tattoo Studio: elmo viking entre machados cruzados"
                  width={1254}
                  height={1254}
                  loading="lazy"
                />
              </figure>
            </div>
            <dl className="manifesto__facts">
              <div data-reveal style={{ ['--d' as string]: '60ms' }}>
                <dt className="caps">Trajetória</dt>
                <dd>Mais de 18 anos transformando histórias em arte</dd>
              </div>
              <div data-reveal style={{ ['--d' as string]: '120ms' }}>
                <dt className="caps">Reputação</dt>
                <dd>
                  <a href="#avaliacoes" className="manifesto__rating">
                    <Stars size={13} />
                    <span>
                      {studio.rating.score} no Google · {studio.rating.count} avaliações
                    </span>
                  </a>
                </dd>
              </div>
              <div data-reveal style={{ ['--d' as string]: '180ms' }}>
                <dt className="caps">Estilos</dt>
                <dd>Arte nórdica, medieval, oriental e contemporânea</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
