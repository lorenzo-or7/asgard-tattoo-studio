import { useState } from 'react';
import { ArrowUpRight, MapPin, Navigation } from 'lucide-react';
import { dayNames, fullAddress, studio, waLink, weekHours } from '../data/site';
import { useOpenNow } from '../hooks';
import { IconFacebook, IconInstagram, IconTikTok, IconWhatsApp } from './Icons';
import Decor from './Decor';

const fmt = (m: number) => `${Math.floor(m / 60)}h${m % 60 ? String(m % 60).padStart(2, '0') : ''}`;
// semana começando na terça (ordem de leitura do estúdio)
const order = [2, 3, 4, 5, 6, 0, 1];

export default function Contact() {
  const status = useOpenNow();
  const [mapOn, setMapOn] = useState(false);

  return (
    <section id="contato" className="section contact" aria-labelledby="contato-title">
      <div className="wrap">
        <p className="eyebrow">Contato</p>
        <div className="contact__cta">
          <h2 id="contato-title" className="contact__title display">
            <span className="line-mask"><span>Vamos transformar</span></span>{' '}
            <span className="line-mask"><span style={{ ['--d' as string]: '90ms' }}>sua ideia <em>em arte?</em></span></span>
          </h2>
          <div className="contact__btns" data-reveal>
            <Decor name="corvo-pousado" w={203} h={388} className="contact__raven" />
            <a className="btn btn--solid" href={waLink('Olá, Asgard! Gostaria de conversar sobre uma tatuagem.')} target="_blank" rel="noopener noreferrer">
              <IconWhatsApp size={17} />
              Chamar no WhatsApp
              <ArrowUpRight strokeWidth={1.8} />
            </a>
            <a className="btn btn--line" href="#planejar">
              Planejar antes
            </a>
          </div>
        </div>

        <div className="contact__grid">
          <div className="contact__info">
            <div className="contact__block">
              <h3 className="caps muted">Endereço</h3>
              <p className="contact__addr">
                R. Comendador Araújo, 110 — Lj 03
                <br />
                Centro, Curitiba — PR
                <br />
                CEP 80420-000
              </p>
              <div className="contact__links">
                <a className="btn btn--text" href={studio.links.directions} target="_blank" rel="noopener noreferrer">
                  <Navigation size={15} strokeWidth={1.7} />
                  <span>Traçar rota</span>
                </a>
                <a className="btn btn--text" href={studio.links.maps} target="_blank" rel="noopener noreferrer">
                  <MapPin size={15} strokeWidth={1.7} />
                  <span>Abrir no Google Maps</span>
                </a>
              </div>
            </div>

            <div className="contact__block contact__block--hours">
              <div className="contact__hours-head">
                <h3 className="caps muted">Horários</h3>
                <p className={`status ${status.open ? 'is-open' : ''}`}>
                  <i aria-hidden="true" />
                  {status.label}
                </p>
              </div>
              <ul className="hours" aria-label="Horário de funcionamento">
                {order.map((d) => {
                  const h = weekHours[d];
                  return (
                    <li key={d} className={d === status.day ? 'is-today' : ''} aria-current={d === status.day ? 'date' : undefined}>
                      <span>{dayNames[d]}</span>
                      <span>{h ? `${fmt(h.open)} – ${fmt(h.close)}` : 'Fechado'}</span>
                    </li>
                  );
                })}
              </ul>
              <p className="field__hint">Horário de Brasília. Em feriados o funcionamento pode mudar: confirme pelo WhatsApp.</p>
            </div>

            <div className="contact__block">
              <h3 className="caps muted">Fale com a Asgard</h3>
              <ul className="contact__social">
                <li>
                  <a href={waLink()} target="_blank" rel="noopener noreferrer">
                    <IconWhatsApp size={18} /> WhatsApp {studio.whatsappDisplay}
                  </a>
                </li>
                <li>
                  <a href={studio.links.instagram} target="_blank" rel="noopener noreferrer">
                    <IconInstagram size={18} /> Instagram @asgardtattoo
                  </a>
                </li>
                <li>
                  <a href={studio.links.tiktok} target="_blank" rel="noopener noreferrer">
                    <IconTikTok size={18} /> TikTok @asgardtattoocwb
                  </a>
                </li>
                <li>
                  <a href={studio.links.facebook} target="_blank" rel="noopener noreferrer">
                    <IconFacebook size={18} /> Facebook asgardtattoocwb
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="map">
            {mapOn ? (
              <iframe
                title={`Mapa do Google com a localização da Asgard Tattoo Studio: ${fullAddress}`}
                src={studio.links.mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <div className="map__consent">
                <MapPin size={28} strokeWidth={1.3} aria-hidden="true" />
                <p className="map__addr display">R. Comendador Araújo, 110</p>
                <p className="muted">
                  O mapa é carregado do Google Maps. Ao ativá-lo, o Google pode registrar sua visita conforme a política dele.
                </p>
                <div className="map__btns">
                  <button type="button" className="btn btn--line" onClick={() => setMapOn(true)}>
                    Carregar mapa
                  </button>
                  <a className="btn btn--text" href={studio.links.maps} target="_blank" rel="noopener noreferrer">
                    <span>Abrir no Google Maps</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
