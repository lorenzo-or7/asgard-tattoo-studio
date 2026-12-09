import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react';
import { asset, studio, thumb, works } from '../data/site';
import { Stars } from './Icons';
import { prefersReducedMotion } from '../hooks';
import Decor from './Decor';

/**
 * Hero V2: composição em duas colunas. À esquerda, o nome Asgard inteiro, a headline, os CTAs e a prova social;
 * à direita, a fotografia sangrando até a borda da tela, com revelação por máscara e parallax contido.
 * Nada fica atrás da foto, e os CTAs são utilizáveis desde o primeiro frame.
 */
export default function Hero() {
  const [ready, setReady] = useState(false);
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // parallax leve: só enquanto a hero está visível, sem movimento reduzido
  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    let raf = 0;
    let visible = true;
    const update = () => {
      raf = 0;
      const p = Math.min(1, Math.max(0, window.scrollY / Math.max(1, root.offsetHeight)));
      root.style.setProperty('--hero-p', p.toFixed(4));
    };
    const onScroll = () => {
      if (visible && !raf) raf = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(root);
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="inicio" ref={rootRef} className={`hero ${ready ? 'is-ready' : ''}`} aria-labelledby="hero-title">
      <div className="hero__inner wrap">
        <div className="hero__text">
          <div className="hero__top">
            <p className="caps hero__kicker">
              <span>Tatuagem autoral</span>
              <span aria-hidden="true">·</span>
              <span>Cultura medieval e nórdica</span>
            </p>
            <Decor name="corvo-voo" className="hero__raven" w={520} h={279} />
          </div>

          <p className="hero__brand display" aria-hidden="true">
            <span className="line-mask">
              <span>Asgard</span>
            </span>
          </p>

          <h1 id="hero-title" className="display hero__title">
            <span className="sr-only">Asgard Tattoo Studio: </span>
            <span className="line-mask">
              <span style={{ ['--d' as string]: '160ms' }}>Histórias que</span>
            </span>{' '}
            <span className="line-mask">
              <span style={{ ['--d' as string]: '260ms' }}>
                ficam <em>na pele.</em>
              </span>
            </span>
          </h1>

          <p className="hero__sub">
            Estúdio de tatuagem autoral no Centro de Curitiba, com forte influência medieval e nórdica, diferentes
            estilos e atendimento personalizado.
          </p>

          <div className="hero__ctas">
            <a href="#planejar" className="btn btn--solid">
              Planeje sua tatuagem
              <ArrowUpRight strokeWidth={1.8} />
            </a>
            <a href="#portfolio" className="btn btn--line">
              Explorar portfólio
              <ArrowDownRight strokeWidth={1.8} />
            </a>
          </div>

          <ul className="hero__facts">
            <li>
              <a href="#avaliacoes" className="hero__rating">
                <Stars size={13} />
                <span>
                  <strong>{studio.rating.score}</strong> no Google · {studio.rating.count} avaliações
                </span>
              </a>
            </li>
            <li>
              <MapPin size={15} strokeWidth={1.6} aria-hidden="true" />
              <span>R. Comendador Araújo, 110 · Centro, Curitiba</span>
            </li>
          </ul>
        </div>

        <figure className="hero__figure">
          <div className="hero__frame">
            <img
              src={asset('artistas/christiano/portfolio/costas-nordico-celta.webp')}
              srcSet={`${thumb('artistas/christiano/portfolio/costas-nordico-celta.webp')} 720w, ${asset('artistas/christiano/portfolio/costas-nordico-celta.webp')} 1254w`}
              sizes="(max-width: 899px) 100vw, 52vw"
              alt="Tatuagem monumental em preto e cinza cobrindo as costas inteiras, com composição nórdica e entrelaçados celtas, de Christiano Hammerhand"
              width={1254}
              height={1254}
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <figcaption>
            <span className="caps">Costas nórdico-celtas</span>
            <span className="hero__credit">Christiano Hammerhand</span>
            <a href="#portfolio" className="hero__more caps">
              {works.length} trabalhos <ArrowDownRight size={14} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
