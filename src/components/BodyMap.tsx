import { useId, useState, type ReactNode } from 'react';

export type RegionId =
  | 'pescoco' | 'nuca' | 'ombro' | 'peito' | 'abdomen' | 'costas' | 'lombar'
  | 'braco' | 'antebraco' | 'mao' | 'coxa' | 'perna' | 'tornozelo';

export const regionLabels: Record<RegionId, string> = {
  pescoco: 'Pescoço',
  nuca: 'Nuca',
  ombro: 'Ombro',
  peito: 'Peito',
  abdomen: 'Abdômen e costela',
  costas: 'Costas',
  lombar: 'Lombar',
  braco: 'Braço',
  antebraco: 'Antebraço',
  mao: 'Mão',
  coxa: 'Coxa',
  perna: 'Perna e panturrilha',
  tornozelo: 'Tornozelo e pé',
};

export const regionOrder: RegionId[] = [
  'pescoco', 'nuca', 'ombro', 'peito', 'costas', 'abdomen', 'lombar',
  'braco', 'antebraco', 'mao', 'coxa', 'perna', 'tornozelo',
];

type View = 'frente' | 'costas';

/* ---------- desenho ----------
 * viewBox 200 × 440, figura de ~8 cabeças, eixo de simetria em x = 100.
 * Cada lado é desenhado uma vez e espelhado. As regiões ladrilham o corpo inteiro,
 * então a área clicável é exatamente a área desenhada. */
const mirror = (d: string) => {
  let i = 0;
  return d.replace(/-?\d+(\.\d+)?/g, (n) => (i++ % 2 === 0 ? String(200 - Number(n)) : n));
};
const both = (d: string) => [d, mirror(d)];

const P = {
  head: 'M100 8C112 8 120 18 120 32C120 46 114 58 100 62C86 58 80 46 80 32C80 18 88 8 100 8Z',
  neck: 'M91 54C91 64 90 71 84 77C78 80 72 83 66 85L134 85C128 83 122 80 116 77C110 71 109 64 109 54C106 58 103 60 100 61C97 60 94 58 91 54Z',
  shoulder: 'M66 85C58 86 51 90 47 98C44 106 45 114 48 120C54 121 60 122 66 124C60 112 61 97 66 85Z',
  arm: 'M48 120C54 121 60 122 66 124C64 140 62 156 60 172C54 175 46 175 40 172C40 156 43 136 48 120Z',
  forearm: 'M40 172C46 175 54 175 60 172C60 190 56 214 53 234C49 236 41 236 37 234C34 212 35 188 40 172Z',
  handFront: 'M37 234C41 236 49 236 53 234C56 238 59 245 58 251C57 254 55 253 53 250C54 259 52 268 46 273C40 275 35 268 33 258C32 250 34 240 37 234Z',
  handBack: 'M37 234C41 236 49 236 53 234C55 242 55 252 52 262C50 270 46 274 42 273C37 272 34 264 33 256C32 248 34 240 37 234Z',
  thigh: 'M69 234C78 236 90 240 99 246C98 272 97 296 95 320C89 324 83 324 77 320C71 296 64 262 69 234Z',
  leg: 'M77 320C83 324 89 324 95 320C97 338 96 356 93 372C92 384 92 392 92 398C89 400 85 400 82 398C81 390 79 380 77 368C73 352 73 336 77 320Z',
  footFront: 'M82 398C85 400 89 400 92 398C93 405 94 412 95 418C96 423 94 427 90 428C86 429 80 429 77 427C74 425 74 421 76 417C78 411 80 404 82 398Z',
  footBack: 'M82 398C85 400 89 400 92 398C93 406 94 414 94 420C94 426 90 429 87 429C84 429 80 426 80 420C80 414 81 406 82 398Z',
  chest: 'M66 85L134 85C139 97 140 112 134 124C122 134 110 136 100 134C90 136 78 134 66 124C60 112 61 97 66 85Z',
  abdomen: 'M66 124C78 134 90 136 100 134C110 136 122 134 134 124C133 140 130 160 126 186C128 196 130 206 130 214C118 218 108 226 100 232C92 226 82 218 70 214C70 206 72 196 74 186C70 160 67 140 66 124Z',
  pelvis: 'M70 214C82 218 92 226 100 232C108 226 118 218 130 214C132 222 132 228 131 234C122 236 110 240 101 246L99 246C90 240 78 236 69 234C68 228 68 222 70 214Z',
  upperBack: 'M66 85L134 85C139 97 140 112 134 124C133 140 131 156 128 172C118 174 108 175 100 175C92 175 82 174 72 172C69 156 67 140 66 124C60 112 61 97 66 85Z',
  pelvisBack: 'M70 214C80 216 90 218 100 218C110 218 120 216 130 214C132 222 132 228 131 234C122 236 110 240 101 246L99 246C90 240 78 236 69 234C68 228 68 222 70 214Z',
  lowerBack: 'M72 172C82 174 92 175 100 175C108 175 118 174 128 172C127 178 126 182 126 186C128 196 130 206 130 214C120 216 110 218 100 218C90 218 80 216 70 214C70 206 72 196 74 186C74 182 73 178 72 172Z',
};

type Part = { id: RegionId | null; d: string };

const limbs = (view: View): Part[] => [
  ...both(P.shoulder).map((d) => ({ id: 'ombro' as const, d })),
  ...both(P.arm).map((d) => ({ id: 'braco' as const, d })),
  ...both(P.forearm).map((d) => ({ id: 'antebraco' as const, d })),
  ...both(view === 'frente' ? P.handFront : P.handBack).map((d) => ({ id: 'mao' as const, d })),
  ...both(P.thigh).map((d) => ({ id: 'coxa' as const, d })),
  ...both(P.leg).map((d) => ({ id: 'perna' as const, d })),
  ...both(view === 'frente' ? P.footFront : P.footBack).map((d) => ({ id: 'tornozelo' as const, d })),
];

const parts: Record<View, Part[]> = {
  frente: [
    { id: 'pescoco', d: P.neck },
    { id: 'peito', d: P.chest },
    { id: 'abdomen', d: P.abdomen },
    { id: null, d: P.pelvis },
    ...limbs('frente'),
    { id: null, d: P.head },
  ],
  costas: [
    { id: 'nuca', d: P.neck },
    { id: 'costas', d: P.upperBack },
    { id: 'lombar', d: P.lowerBack },
    { id: null, d: P.pelvisBack },
    ...limbs('costas'),
    { id: null, d: P.head },
  ],
};

// linhas de gravura (anatomia discreta, sem detalhes íntimos)
const details: Record<View, string[]> = {
  frente: [
    ...both('M73 87C82 90 91 89 98 91'),
    'M100 93L100 127',
    'M100 142L100 180',
    'M99 192C99 190 101 190 101 192C101 194 99 194 99 192Z',
    ...both('M77 150C83 152 89 152 95 151'),
    ...both('M82 313C85 308 89 308 92 313'),
    ...both('M80 30C77 30 77 38 80 40'),
    ...both('M44 166C47 169 52 170 57 168'),
  ],
  costas: [
    'M100 90C100 130 100 172 100 214',
    ...both('M76 100C85 104 90 116 88 132C84 138 78 136 74 130'),
    'M100 222L100 242',
    ...both('M71 236C80 243 91 245 98 243'),
    ...both('M44 168C48 173 53 174 58 170'),
    ...both('M81 334C85 346 87 358 86 372'),
    'M84 44C92 51 108 51 116 44',
    ...both('M80 30C77 30 77 38 80 40'),
  ],
};

const present: Record<View, Set<RegionId>> = {
  frente: new Set(parts.frente.map((p) => p.id).filter(Boolean) as RegionId[]),
  costas: new Set(parts.costas.map((p) => p.id).filter(Boolean) as RegionId[]),
};

type Props = { selected: RegionId[]; onToggle: (id: RegionId) => void; children?: ReactNode };

/**
 * Mapa corporal: ilustração anatômica em SVG (frente e costas) sincronizada com a lista de caixas de seleção.
 * A lista é o controle acessível (teclado e leitor de tela); o desenho é um atalho visual para ponteiro e toque.
 * Focar ou apontar um item da lista destaca a região no desenho, trocando de vista quando necessário.
 */
export default function BodyMap({ selected, onToggle, children }: Props) {
  const uid = useId();
  const [view, setView] = useState<View>('frente');
  const [hover, setHover] = useState<RegionId | null>(null);

  const highlight = (id: RegionId | null) => {
    setHover(id);
    if (id && !present[view].has(id)) setView(view === 'frente' ? 'costas' : 'frente');
  };

  const status = hover
    ? regionLabels[hover]
    : selected.length
      ? `${selected.length} ${selected.length === 1 ? 'região marcada' : 'regiões marcadas'}`
      : view === 'frente'
        ? 'Vista de frente'
        : 'Vista de costas';

  return (
    <div className="regions">
      <div className="bodymap">
        <div className="bodymap__switch" role="group" aria-label="Vista da ilustração">
          {(['frente', 'costas'] as const).map((v) => (
            <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)}>
              {v === 'frente' ? 'Frente' : 'Costas'}
            </button>
          ))}
        </div>
        <svg viewBox="0 0 200 440" className="bodymap__svg" aria-hidden="true" data-view={view}>
          <defs>
            <pattern id={`${uid}-h`} width="3.2" height="3.2" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
              <line x1="0" y1="0" x2="0" y2="3.2" className="bodymap__hatch" />
            </pattern>
          </defs>
          <g key={view} className="bodymap__figure">
            <g className="bodymap__contour">
              {parts[view].map((p, i) => (
                <path key={i} d={p.d} />
              ))}
            </g>
            {parts[view].map((p, i) =>
              p.id ? (
                <path
                  key={i}
                  d={p.d}
                  className={`bodymap__part${selected.includes(p.id) ? ' is-on' : ''}${hover === p.id ? ' is-hover' : ''}`}
                  onClick={() => onToggle(p.id!)}
                  onPointerEnter={() => setHover(p.id)}
                  onPointerLeave={() => setHover(null)}
                >
                  <title>{regionLabels[p.id]}</title>
                </path>
              ) : (
                <path key={i} d={p.d} className="bodymap__base" />
              )
            )}
            <g className="bodymap__engrave" fill={`url(#${uid}-h)`}>
              {parts[view].map((p, i) => (
                <path key={i} d={p.d} />
              ))}
            </g>
            <g className="bodymap__lines">
              {details[view].map((d, i) => (
                <path key={i} d={d} />
              ))}
            </g>
          </g>
        </svg>
        <p className="bodymap__status caps" aria-hidden="true">
          {status}
        </p>
      </div>

      <div className="regions__list">
        <p className="field__hint">Toque na ilustração ou marque na lista. Pode escolher mais de uma.</p>
        <ul>
          {regionOrder.map((r) => (
            <li key={r}>
              <label
                className="check"
                onPointerEnter={() => highlight(r)}
                onPointerLeave={() => setHover(null)}
              >
                <input
                  type="checkbox"
                  checked={selected.includes(r)}
                  onChange={() => onToggle(r)}
                  onFocus={() => highlight(r)}
                  onBlur={() => setHover(null)}
                />
                <span>{regionLabels[r]}</span>
              </label>
            </li>
          ))}
        </ul>
        {children}
      </div>
    </div>
  );
}
