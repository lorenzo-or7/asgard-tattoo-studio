import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Copy, RotateCcw } from 'lucide-react';
import { artists, asset, styleLabel, styles, waLink, studio, type ArtistId, type StyleId } from '../data/site';
import { useApp } from './AppContext';
import Select from './Select';
import BodyMap, { regionLabels, regionOrder, type RegionId } from './BodyMap';
import { IconWhatsApp } from './Icons';

type ArtistChoice = ArtistId | 'any';
type Size = '' | 'pequeno' | 'medio' | 'grande' | 'nao-sei';
type Color = '' | 'preto' | 'cores' | 'nao-sei';

const sizeLabels: Record<Exclude<Size, ''>, string> = {
  pequeno: 'Pequeno', medio: 'Médio', grande: 'Grande', 'nao-sei': 'Ainda não sei',
};
const colorLabels: Record<Exclude<Color, ''>, string> = {
  preto: 'Preto e cinza', cores: 'Com cores', 'nao-sei': 'Ainda não sei',
};

function Radios<T extends string>({ name, legend, value, options, onChange }: {
  name: string; legend: string; value: T; options: { value: T; label: string }[]; onChange: (v: T) => void;
}) {
  return (
    <fieldset className="radios">
      <legend className="field__label">{legend}</legend>
      <div className="radios__row">
        {options.map((o) => (
          <label key={o.value} className="radio">
            <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function Planner() {
  const { preset } = useApp();
  const [name, setName] = useState('');
  const [artist, setArtist] = useState<ArtistChoice | ''>('');
  const [style, setStyle] = useState<StyleId | 'unsure' | ''>('');
  const [regions, setRegions] = useState<RegionId[]>([]);
  const [otherRegion, setOtherRegion] = useState('');
  const [size, setSize] = useState<Size>('');
  const [cm, setCm] = useState('');
  const [color, setColor] = useState<Color>('');
  const [idea, setIdea] = useState('');
  const [hasRefs, setHasRefs] = useState(false);
  const [error, setError] = useState('');
  const [custom, setCustom] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const ideaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!preset.nonce) return;
    if (preset.artist) setArtist(preset.artist);
    if (preset.style) setStyle(preset.style);
  }, [preset]);

  const toggleRegion = (id: RegionId) =>
    setRegions((r) => (r.includes(id) ? r.filter((x) => x !== id) : [...r, id]));

  const generated = useMemo(() => {
    const lines: string[] = ['Olá, Asgard! Quero planejar uma tatuagem.'];
    if (name.trim()) lines.push(`Meu nome é ${name.trim()}.`);
    lines.push('');
    lines.push('• Serviço: Tatuagem');
    if (artist) lines.push(`• Artista: ${artist === 'any' ? 'Sem preferência' : artists.find((a) => a.id === artist)?.name}`);
    if (style) lines.push(`• Estilo: ${style === 'unsure' ? 'Ainda não sei' : styleLabel(style)}`);
    const reg = regionOrder.filter((r) => regions.includes(r)).map((r) => regionLabels[r]);
    if (otherRegion.trim()) reg.push(otherRegion.trim());
    if (reg.length) lines.push(`• Região: ${reg.join(', ')}`);
    const sz = [size ? sizeLabels[size] : '', cm.trim() ? `aprox. ${cm.trim()} cm` : ''].filter(Boolean).join(', ');
    if (sz) lines.push(`• Tamanho: ${sz}`);
    if (color) lines.push(`• Pigmentação: ${colorLabels[color]}`);
    if (idea.trim()) lines.push('', `Ideia: ${idea.trim()}`);
    if (hasRefs) lines.push('', 'Tenho referências e vou enviar as imagens aqui na conversa.');
    return lines.join('\n');
  }, [name, artist, style, regions, otherRegion, size, cm, color, idea, hasRefs]);

  const message = custom ?? generated;

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (idea.trim().length < 10) {
      setError('Conte sua ideia em pelo menos algumas palavras (mínimo de 10 caracteres).');
      ideaRef.current?.focus();
      return;
    }
    setError('');
    window.open(waLink(message), '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="planejar" className="section planner" aria-labelledby="planejar-title" data-anchor>
      <div className="wrap">
        <header className="section-head">
          <p className="eyebrow">Orçamento</p>
          <div className="section-head__row">
            <h2 id="planejar-title" className="h2">
              <span className="line-mask"><span>Planeje sua</span></span>{' '}
              <span className="line-mask"><span style={{ ['--d' as string]: '90ms' }}><em>tatuagem.</em></span></span>
            </h2>
            <p className="lede" data-reveal>
              Preencha o que já souber. No fim, a mensagem fica pronta para enviar ao WhatsApp do estúdio, onde o orçamento é
              combinado. Nada é enviado ou guardado por este site.
            </p>
          </div>
        </header>

        <form className="planner__form" onSubmit={send} noValidate>
          <div className="planner__col">
            <fieldset className="step">
              <legend className="step__legend">
                <span className="step__n">01</span> Artista
              </legend>
              <div className="artist-pick" role="radiogroup" aria-label="Artista">
                {[...artists.map((a) => ({ id: a.id as ArtistChoice, label: a.name, img: a.portrait })), { id: 'any' as ArtistChoice, label: 'Sem preferência', img: '' }].map(
                  (o, i) => (
                    <label key={o.id} className="artist-pick__opt">
                      <input
                        type="radio"
                        name="artist"
                        value={o.id}
                        checked={artist === o.id}
                        onChange={() => setArtist(o.id)}
                        data-planner-start={i === 0 ? true : undefined}
                      />
                      <span className="artist-pick__box">
                        {o.img ? <img src={asset(o.img)} alt="" width={56} height={56} loading="lazy" /> : <span className="artist-pick__crest" aria-hidden="true" />}
                        <span>{o.label}</span>
                      </span>
                    </label>
                  )
                )}
              </div>
            </fieldset>

            <fieldset className="step">
              <legend className="step__legend">
                <span className="step__n">02</span> Estilo e serviço
              </legend>
              <div className="step__grid">
                <div className="field">
                  <span className="field__label">Serviço</span>
                  <p className="field__static">Tatuagem</p>
                </div>
                <Select
                  label="Estilo"
                  value={style}
                  placeholder="Escolha um estilo"
                  onChange={(v) => setStyle(v)}
                  options={[...styles.map((s) => ({ value: s.id as StyleId | 'unsure', label: s.label })), { value: 'unsure', label: 'Ainda não sei' }]}
                />
              </div>
            </fieldset>

            <fieldset className="step">
              <legend className="step__legend">
                <span className="step__n">03</span> Região do corpo
              </legend>
              <BodyMap selected={regions} onToggle={toggleRegion}>
                <label className="field">
                  <span className="field__label">Outra região (opcional)</span>
                  <input className="input" value={otherRegion} onChange={(e) => setOtherRegion(e.target.value)} maxLength={60} placeholder="Ex.: atrás da orelha" />
                </label>
              </BodyMap>
            </fieldset>
          </div>

          <div className="planner__col">
            <fieldset className="step">
              <legend className="step__legend">
                <span className="step__n">04</span> Tamanho e pigmentação
              </legend>
              <div className="size-row">
                <Radios
                  name="size"
                  legend="Tamanho aproximado (opcional)"
                  value={size}
                  onChange={setSize}
                  options={(Object.keys(sizeLabels) as Exclude<Size, ''>[]).map((k) => ({ value: k, label: sizeLabels[k] }))}
                />
                <label className="field">
                  <span className="field__label">Ou em centímetros</span>
                  <input className="input input--short" inputMode="numeric" value={cm} onChange={(e) => setCm(e.target.value.replace(/[^\d,.]/g, '').slice(0, 5))} placeholder="Ex.: 12" />
                </label>
              </div>
              <Radios
                name="color"
                legend="Preferência de pigmentação"
                value={color}
                onChange={setColor}
                options={(Object.keys(colorLabels) as Exclude<Color, ''>[]).map((k) => ({ value: k, label: colorLabels[k] }))}
              />
            </fieldset>

            <fieldset className="step">
              <legend className="step__legend">
                <span className="step__n">05</span> Sua ideia
              </legend>
              <label className="field">
                <span className="field__label">Como podemos te chamar? (opcional)</span>
                <input className="input" value={name} onChange={(e) => setName(e.target.value)} maxLength={60} autoComplete="given-name" />
              </label>
              <label className="field">
                <span className="field__label">Descreva a ideia</span>
                <textarea
                  ref={ideaRef}
                  className="input input--area"
                  rows={3}
                  maxLength={600}
                  value={idea}
                  onChange={(e) => {
                    setIdea(e.target.value);
                    if (error && e.target.value.trim().length >= 10) setError('');
                  }}
                  aria-invalid={!!error}
                  aria-describedby="idea-hint idea-err"
                  placeholder="Ex.: um corvo em voo com runas, traço fino, no antebraço"
                />
                <span id="idea-hint" className="field__hint">{idea.length}/600 · sem dados de saúde ou fotos do corpo, por favor.</span>
                <span id="idea-err" className="field__error" role="alert">{error}</span>
              </label>
              <label className="check check--box">
                <input type="checkbox" checked={hasRefs} onChange={(e) => setHasRefs(e.target.checked)} />
                <span>Tenho imagens de referência. Vou enviá-las direto no WhatsApp, depois de abrir a conversa.</span>
              </label>
            </fieldset>

            <div className="summary">
              <div className="summary__head">
                <div>
                  <p className="step__legend"><span className="step__n">06</span> Resumo da mensagem</p>
                  <p className="field__hint">Você pode editar o texto antes de enviar.</p>
                </div>
                {custom !== null && (
                  <button type="button" className="btn btn--text btn--sm" onClick={() => setCustom(null)}>
                    <RotateCcw size={15} strokeWidth={1.8} />
                    <span>Refazer com os campos</span>
                  </button>
                )}
              </div>
              <label className="sr-only" htmlFor="msg">Mensagem para o WhatsApp</label>
              <textarea id="msg" className="input input--area summary__text" rows={6} value={message} onChange={(e) => setCustom(e.target.value)} />
              <div className="summary__actions">
                <button type="submit" className="btn btn--solid">
                  <IconWhatsApp size={17} />
                  Enviar ideia pelo WhatsApp
                  <ArrowUpRight strokeWidth={1.8} />
                </button>
                <button type="button" className="btn btn--line" onClick={copy}>
                  <Copy size={16} strokeWidth={1.7} />
                  {copied ? 'Mensagem copiada' : 'Copiar mensagem'}
                </button>
              </div>
              <p className="summary__note muted" aria-live="polite">
                {sent ? (
                  <>
                    Abrimos o WhatsApp em outra aba. Se não abriu,{' '}
                    <a href={waLink(message)} target="_blank" rel="noopener noreferrer">use este link direto</a> ou copie a
                    mensagem e envie para {studio.whatsappDisplay}.
                  </>
                ) : (
                  <>O orçamento é passado pelo estúdio na conversa. WhatsApp: {studio.whatsappDisplay}.</>
                )}
              </p>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
