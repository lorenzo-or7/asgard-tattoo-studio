export type DecorName = 'corvo-voo' | 'corvo-pousado' | 'dragao' | 'machado';

type Props = {
  name: DecorName;
  w: number;
  h: number;
  className?: string;
  /** "ink": figura em tinta, tingida pelo tema via máscara. "photo": artefato com cor própria (machado). */
  mode?: 'ink' | 'photo';
};

const url = (name: DecorName) => `${import.meta.env.BASE_URL}decor/${name}.webp`;

/**
 * Ornamento puramente visual: não recebe foco, cliques nem é anunciado por leitores de tela.
 * As figuras de tinta usam a imagem como máscara e herdam a cor do tema (--deco-ink),
 * para nunca ficarem pretas sobre o fundo escuro nem ganharem halos.
 */
export default function Decor({ name, w, h, className = '', mode = 'ink' }: Props) {
  if (mode === 'photo') {
    return (
      <img
        className={`decor decor--photo ${className}`}
        src={url(name)}
        alt=""
        aria-hidden="true"
        width={w}
        height={h}
        loading="lazy"
        decoding="async"
        draggable={false}
      />
    );
  }
  return (
    <span
      className={`decor decor--ink ${className}`}
      aria-hidden="true"
      style={{ aspectRatio: `${w} / ${h}`, ['--decor' as string]: `url("${url(name)}")` }}
    />
  );
}
