import { AlertTriangle, ArrowUpRight, Bandage, Droplets, Eye, FlaskRound, Hand, MessageCircle, Plus, Sun, Waves } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { careSteps, faq, waLink, type CareIcon } from '../data/site';
import { IconWhatsApp } from './Icons';
import Decor from './Decor';

const icons: Record<CareIcon, LucideIcon> = {
  bandage: Bandage,
  droplet: Droplets,
  jar: FlaskRound,
  hand: Hand,
  waves: Waves,
  sun: Sun,
  eye: Eye,
  chat: MessageCircle,
};

/** Guia pós-tattoo em grade 4 × 2: os oito cuidados visíveis de uma vez, sem depender de hover. */
export default function Care() {
  return (
    <section id="cuidados" className="section care" aria-labelledby="cuidados-title">
      <div className="wrap">
        <header className="section-head">
          <p className="eyebrow">Pós-tattoo</p>
          <div className="section-head__row">
            <h2 id="cuidados-title" className="h2">
              <span className="line-mask"><span>Cuidar bem</span></span>{' '}
              <span className="line-mask"><span style={{ ['--d' as string]: '90ms' }}><em>é parte da arte.</em></span></span>
            </h2>
            <p className="lede" data-reveal>
              Oito cuidados básicos para a cicatrização. As orientações do seu tatuador no dia da sessão valem sempre mais
              que este resumo.
            </p>
          </div>
        </header>

        <ol className="care__grid">
          {careSteps.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <li key={s.title} className="care-card" data-reveal style={{ ['--d' as string]: `${(i % 4) * 70}ms` }}>
                <div className="care-card__top">
                  <span className="care-card__n display" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="care-card__icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.4} />
                  </span>
                </div>
                <h3 className="care-card__title">{s.title}</h3>
                <p className="care-card__text">{s.text}</p>
              </li>
            );
          })}
        </ol>

        <div className="care__foot">
          <div className="care__alert" role="note">
            <AlertTriangle size={20} strokeWidth={1.6} aria-hidden="true" />
            <div>
              <p className="care__alert-title">Sinais de alerta</p>
              <p>
                Vermelhidão que se espalha, dor que aumenta com os dias, secreção com pus ou febre não são esperados.
                Nesses casos, procure avaliação de um profissional de saúde e avise o estúdio.
              </p>
            </div>
          </div>
          <a
            className="btn btn--solid care__cta"
            href={waLink('Olá! Fiz uma tatuagem na Asgard e tenho uma dúvida sobre os cuidados.')}
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconWhatsApp size={16} />
            Fale com seu tatuador
            <ArrowUpRight strokeWidth={1.8} />
          </a>
        </div>

        <div className="faq" id="faq">
          <div className="faq__aside">
            <h3 className="faq__title display">Perguntas frequentes</h3>
            <Decor name="dragao" w={900} h={540} className="faq__dragon" />
          </div>
          <div className="faq__list">
            {faq.map((f) => (
              <details key={f.q} className="faq__item">
                <summary>
                  <span>{f.q}</span>
                  <Plus size={18} strokeWidth={1.5} aria-hidden="true" />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
