import { useEffect, useState } from 'react';
import { waLink } from '../data/site';
import { IconWhatsApp } from './Icons';

/**
 * Atalho discreto para o WhatsApp. Some sobre o planejador, o contato e o rodapé, onde já há CTAs,
 * e também sempre que um botão da página entra na faixa inferior da tela, para nunca cobrir um CTA.
 */
export default function WhatsAppFloat() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const zones = new Set<Element>();
    const near = new Set<Element>();
    let past = false;
    const update = () => setShow(past && zones.size === 0 && near.size === 0);

    const sections = ['planejar', 'contato'].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const foot = document.querySelector('.footer');
    if (foot) sections.push(foot as HTMLElement);
    const zoneIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? zones.add(e.target) : zones.delete(e.target)));
        update();
      },
      { rootMargin: '0px 0px -10% 0px' }
    );
    sections.forEach((t) => zoneIO.observe(t));

    // faixa inferior (~18% da altura), onde o botão flutuante fica
    const stripIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? near.add(e.target) : near.delete(e.target)));
        update();
      },
      { rootMargin: '-82% 0px 0px 0px' }
    );
    document.querySelectorAll('main .btn, main .filter').forEach((b) => stripIO.observe(b));

    const onScroll = () => {
      past = window.scrollY > window.innerHeight * 0.8;
      update();
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      zoneIO.disconnect();
      stripIO.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <a
      className={`wa-float ${show ? 'is-on' : ''}`}
      href={waLink('Olá, Asgard! Vim pelo site e quero conversar sobre uma tatuagem.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar com o estúdio no WhatsApp"
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
    >
      <IconWhatsApp size={22} />
      <span className="wa-float__label">WhatsApp</span>
    </a>
  );
}
