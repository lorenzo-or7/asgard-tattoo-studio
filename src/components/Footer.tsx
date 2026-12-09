import { useCallback, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { artists, asset, fullAddress, hoursSummary, studio, styles, waLink } from '../data/site';
import { useFocusTrap, useScrollLock } from '../hooks';
import { IconFacebook, IconInstagram, IconTikTok, IconWhatsApp } from './Icons';
import { NAV } from './Header';

function Privacy({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, true, onClose);
  useScrollLock(true);
  return (
    <div className="panel panel--narrow" role="dialog" aria-modal="true" aria-labelledby="priv-title" ref={ref}>
      <div className="panel__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="panel__sheet prose">
        <header className="panel__head">
          <h2 id="priv-title" className="display panel__title">Privacidade</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Fechar" data-autofocus>
            <X size={20} strokeWidth={1.6} />
          </button>
        </header>
        <p>Este site não tem cadastro, não usa formulários com servidor próprio e não guarda os dados que você digita.</p>
        <p>
          O planejador de tatuagem monta uma mensagem no seu navegador. Ela só sai do seu aparelho quando você toca em
          “Enviar ideia pelo WhatsApp”: aí o WhatsApp abre com o texto pronto e a conversa segue sob as regras do WhatsApp.
        </p>
        <p>
          O site guarda no seu navegador apenas a preferência de tema (claro ou escuro). O mapa do Google só é carregado se
          você clicar em “Carregar mapa”. Links para Instagram, TikTok, Facebook, WhatsApp e Google levam a serviços de
          terceiros, com políticas próprias.
        </p>
        <p>
          Dúvidas sobre seus dados: fale com o estúdio pelo WhatsApp {studio.whatsappDisplay} ou presencialmente no
          endereço {fullAddress}.
        </p>
      </div>
    </div>
  );
}

export default function Footer() {
  const [privacy, setPrivacy] = useState(false);
  const close = useCallback(() => setPrivacy(false), []);
  const year = new Date().getFullYear();

  return (
    <footer className="footer" aria-labelledby="footer-title">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__brand">
            <img src={asset('identidade/asgard-brasao.webp')} alt="Brasão da Asgard Tattoo Studio" width={120} height={120} loading="lazy" />
            <div>
              <h2 id="footer-title" className="display footer__name">Asgard Tattoo Studio</h2>
              <p className="muted">
                Tatuagem autoral com alma medieval no Centro de Curitiba. Atendimento personalizado, ambiente descontraído
                e mais de 18 anos transformando histórias em arte.
              </p>
            </div>
          </div>
          <a className="btn btn--solid" href="#planejar">
            Solicitar orçamento
            <ArrowUpRight strokeWidth={1.8} />
          </a>
        </div>

        <div className="footer__cols">
          <nav aria-label="Rodapé">
            <h3 className="caps muted">Navegação</h3>
            <ul>
              {NAV.map((n) => (
                <li key={n.id}><a href={`#${n.id}`}>{n.label}</a></li>
              ))}
              <li><a href="#planejar">Orçamento</a></li>
            </ul>
          </nav>
          <div>
            <h3 className="caps muted">Estilos</h3>
            <ul>
              {styles.map((s) => (
                <li key={s.id}><a href="#portfolio">{s.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="caps muted">Artistas e cuidados</h3>
            <ul>
              {artists.map((a) => (
                <li key={a.id}>
                  <a href={a.instagram} target="_blank" rel="noopener noreferrer">{a.name}</a>
                </li>
              ))}
              <li><a href="#cuidados">Guia pós-tattoo</a></li>
              <li><a href="#faq">Perguntas frequentes</a></li>
            </ul>
          </div>
          <div>
            <h3 className="caps muted">Visite</h3>
            <address>
              R. Comendador Araújo, 110 — Lj 03
              <br />
              Centro, Curitiba — PR, 80420-000
            </address>
            <ul className="footer__hours">
              {hoursSummary.map((h) => (
                <li key={h.days}><span>{h.days}</span><span>{h.hours}</span></li>
              ))}
            </ul>
            <a className="footer__route" href={studio.links.directions} target="_blank" rel="noopener noreferrer">
              Traçar rota no Google Maps <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>
          <div>
            <h3 className="caps muted">Redes</h3>
            <ul className="footer__social">
              <li><a href={waLink()} target="_blank" rel="noopener noreferrer"><IconWhatsApp size={16} /> {studio.whatsappDisplay}</a></li>
              <li><a href={studio.links.instagram} target="_blank" rel="noopener noreferrer"><IconInstagram size={16} /> Instagram</a></li>
              <li><a href={studio.links.tiktok} target="_blank" rel="noopener noreferrer"><IconTikTok size={16} /> TikTok</a></li>
              <li><a href={studio.links.facebook} target="_blank" rel="noopener noreferrer"><IconFacebook size={16} /> Facebook</a></li>
            </ul>
          </div>
        </div>

        <div className="rule" aria-hidden="true"><i /></div>
        <p className="footer__mega display" aria-hidden="true">Asgard</p>

        <div className="footer__base">
          <p className="muted">© {year} Asgard Tattoo Studio. Todos os direitos reservados.</p>
          <button type="button" className="footer__privacy" onClick={() => setPrivacy(true)}>
            Política de privacidade
          </button>
          <a
            className="signature"
            href="https://lorenzo-or7.github.io/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Idealizado e desenvolvido por Lorenzo Orsetti (abre em nova aba)"
          >
            <img src={asset('identidade/or7-assinatura.webp')} alt="Or7 · Idealizado e desenvolvido por Lorenzo Orsetti" width={2048} height={682} loading="lazy" />
          </a>
        </div>
      </div>
      {privacy && <Privacy onClose={close} />}
    </footer>
  );
}
