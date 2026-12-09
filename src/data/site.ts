/**
 * Dados centralizados da Asgard Tattoo Studio.
 * Tudo o que aparece no site vem daqui: contatos, horários, artistas, trabalhos e avaliações.
 * Itens marcados com "VALIDAR" precisam ser reconfirmados com o estúdio antes de publicação.
 */

export const asset = (path: string) => `${import.meta.env.BASE_URL}assets/${path}`;
export const thumb = (path: string) => `${import.meta.env.BASE_URL}thumbs/${path}`;

export const studio = {
  name: 'Asgard Tattoo Studio',
  shortName: 'Asgard',
  address: {
    street: 'R. Comendador Araújo, 110',
    unit: 'Lj 03',
    district: 'Centro',
    city: 'Curitiba',
    state: 'PR',
    zip: '80420-000',
  },
  // VALIDAR: número normalizado a partir de +55 41 9717-0235.
  whatsappDisplay: '(41) 99717-0235',
  whatsappNumber: '5541997170235',
  links: {
    instagram: 'https://www.instagram.com/asgardtattoo/',
    tiktok: 'https://www.tiktok.com/@asgardtattoocwb',
    facebook: 'https://www.facebook.com/asgardtattoocwb',
    linktree: 'https://linktr.ee/asgardtattoocwb',
    // Link curto validado em 08/12/2026: abre o perfil "Asgard Tattoo — R. Comendador Araújo, 110, Loja 03".
    maps: 'https://maps.app.goo.gl/8SoeVy2CPo6PeGS38',
    directions:
      'https://www.google.com/maps/dir/?api=1&destination=R.+Comendador+Ara%C3%BAjo%2C+110+-+Loja+03+-+Centro%2C+Curitiba+-+PR%2C+80420-000',
    mapEmbed:
      'https://www.google.com/maps?q=Asgard+Tattoo,+R.+Comendador+Ara%C3%BAjo,+110+-+Loja+03+-+Centro,+Curitiba+-+PR,+80420-000&output=embed',
  },
  // VALIDAR antes de publicar: fotografia da captura fornecida, não dado em tempo real.
  rating: { score: '5,0', count: 219, capturedAt: '08/12/2026' },
  // Material divulgado pelo estúdio. A data de fundação não foi confirmada e não é publicada.
  experienceClaim: 'Mais de 18 anos transformando histórias em arte',
} as const;

export const fullAddress = `${studio.address.street} — ${studio.address.unit} — ${studio.address.district}, ${studio.address.city} — ${studio.address.state}, CEP ${studio.address.zip}`;

export const waLink = (message?: string) =>
  `https://wa.me/${studio.whatsappNumber}${message ? `?text=${encodeURIComponent(message)}` : ''}`;

/* ---------- Horários (fuso America/Sao_Paulo) ---------- */
// 0 = domingo ... 6 = sábado. null = fechado.
export type DayHours = { open: number; close: number } | null;
export const weekHours: DayHours[] = [
  { open: 11 * 60, close: 15 * 60 }, // domingo
  null, // segunda
  { open: 11 * 60, close: 20 * 60 },
  { open: 11 * 60, close: 20 * 60 },
  { open: 11 * 60, close: 20 * 60 },
  { open: 11 * 60, close: 20 * 60 },
  { open: 11 * 60, close: 20 * 60 }, // sábado
];
export const dayNames = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
export const hoursSummary = [
  { days: 'Terça a sábado', hours: '11h – 20h' },
  { days: 'Domingo', hours: '11h – 15h' },
  { days: 'Segunda', hours: 'Fechado' },
];

/* ---------- Estilos ---------- */
export type StyleId = 'nordico' | 'dark' | 'blackwork' | 'runas' | 'oriental' | 'fineline';
export const styles: { id: StyleId; label: string }[] = [
  { id: 'nordico', label: 'Nórdico e medieval' },
  { id: 'dark', label: 'Dark Art' },
  { id: 'blackwork', label: 'Blackwork e ornamental' },
  { id: 'runas', label: 'Runas e geométrico' },
  { id: 'oriental', label: 'Oriental' },
  { id: 'fineline', label: 'Fine Line' },
];
export const styleLabel = (id: StyleId) => styles.find((s) => s.id === id)?.label ?? id;

/* ---------- Artistas ---------- */
export type ArtistId = 'christiano' | 'sylvie';
export type Artist = {
  id: ArtistId;
  name: string;
  firstName: string;
  experience: string;
  specialties: string[];
  instagram: string;
  handle: string;
  portrait: string;
  portraitAlt: string;
};

// VALIDAR: retratos associados pela ordem de envio.
export const artists: Artist[] = [
  {
    id: 'christiano',
    name: 'Christiano Hammerhand',
    firstName: 'Christiano',
    experience: '18 anos de tatuagem',
    specialties: ['Nórdico', 'Dark Art', 'Freehand', 'Biomecânico'],
    instagram: 'https://www.instagram.com/christiano.hammerhand/',
    handle: 'christiano.hammerhand',
    portrait: 'artistas/christiano/retrato.webp',
    portraitAlt: 'Retrato de Christiano Hammerhand, tatuador de barba longa com os braços tatuados',
  },
  {
    id: 'sylvie',
    name: 'Sylvie Yamamoto',
    firstName: 'Sylvie',
    experience: '10 anos de tatuagem',
    specialties: ['Terror japonês', 'Fine line'],
    instagram: 'https://www.instagram.com/sylviedestroy/',
    handle: 'sylviedestroy',
    portrait: 'artistas/sylvie/retrato.webp',
    portraitAlt: 'Retrato de Sylvie Yamamoto, tatuadora de cabelo roxo segurando uma máquina de tatuagem',
  },
];

/* ---------- Trabalhos ---------- */
export type Work = {
  id: string;
  src: string;
  w: number;
  h: number;
  title: string;
  alt: string;
  styles: StyleId[];
  artist: ArtistId | null; // null = trabalho Asgard sem autoria individual confirmada
  position?: string;
};

export const works: Work[] = [
  // Christiano (autoria confirmada pelo usuário)
  {
    id: 'costas-nordico-celta', src: 'artistas/christiano/portfolio/costas-nordico-celta.webp', w: 1254, h: 1254,
    title: 'Costas nórdico-celtas', styles: ['nordico', 'blackwork'], artist: 'christiano',
    alt: 'Tatuagem monumental em preto e cinza cobrindo as costas inteiras, com composição nórdica e entrelaçados celtas',
  },
  {
    id: 'oni-chamas', src: 'artistas/christiano/portfolio/oni-chamas.webp', w: 1254, h: 1254,
    title: 'Máscara oni com chamas', styles: ['oriental'], artist: 'christiano',
    alt: 'Tatuagem de máscara oni envolta em chamas no antebraço',
  },
  {
    id: 'emblema-ornamental', src: 'artistas/christiano/portfolio/emblema-ornamental.webp', w: 1149, h: 1369,
    title: 'Emblema ornamental na nuca', styles: ['blackwork'], artist: 'christiano',
    alt: 'Emblema ornamental em preto tatuado na nuca',
  },
  {
    id: 'machado-nordico', src: 'artistas/christiano/portfolio/machado-nordico.webp', w: 1289, h: 1220,
    title: 'Machado nórdico', styles: ['nordico', 'blackwork'], artist: 'christiano',
    alt: 'Tatuagem de machado nórdico de lâmina dupla com ornamentos',
  },
  {
    id: 'figura-marinha', src: 'artistas/christiano/portfolio/figura-marinha.webp', w: 1144, h: 1375,
    title: 'Figura marinha', styles: [], artist: 'christiano',
    alt: 'Tatuagem de figura feminina com cabelos e vestes em tons de azul, no braço',
  },
  // Sylvie (autoria confirmada pelo usuário)
  {
    id: 'guerreiro-alado', src: 'artistas/sylvie/portfolio/guerreiro-alado.webp', w: 1040, h: 1512,
    title: 'Guerreiro alado', styles: ['dark', 'blackwork'], artist: 'sylvie',
    alt: 'Tatuagem em preto e cinza de guerreiro com asas no braço',
  },
  {
    id: 'eevee-evolucoes', src: 'artistas/sylvie/portfolio/eevee-evolucoes.webp', w: 1044, h: 1507,
    title: 'Eevee e evoluções', styles: [], artist: 'sylvie',
    alt: 'Tatuagem do personagem Eevee cercado por silhuetas de suas evoluções, em manchas de aquarela',
  },
  {
    id: 'retrato-gotico', src: 'artistas/sylvie/portfolio/retrato-gotico.webp', w: 1284, h: 1225,
    title: 'Retrato gótico com espelho', styles: ['dark', 'blackwork'], artist: 'sylvie',
    alt: 'Tatuagem de retrato feminino gótico dentro de moldura de espelho com filigranas',
  },
  {
    id: 'dragao-orelha', src: 'artistas/sylvie/portfolio/dragao-orelha.webp', w: 1280, h: 1229,
    title: 'Dragão na orelha', styles: ['blackwork', 'oriental'], artist: 'sylvie',
    alt: 'Pequeno dragão em traço preto tatuado na orelha, com joias de piercing',
  },
  {
    id: 'simbolo-vermelho', src: 'artistas/sylvie/portfolio/simbolo-vermelho.webp', w: 1149, h: 1369,
    title: 'Crânio em chamas', styles: ['dark'], artist: 'sylvie',
    alt: 'Crânio de chifres envolto em chamas, preenchido em vermelho sólido, tatuado na perna',
  },
  // Coletivos: trabalhos Asgard sem autoria individual confirmada (não atribuir por estilo)
  {
    id: 'corvo-costas', src: 'galeria/corvo-costas.webp', w: 1254, h: 1254,
    title: 'Corvo de asas abertas', styles: ['nordico', 'blackwork'], artist: null,
    alt: 'Corvo de asas abertas tatuado em preto na parte alta das costas',
  },
  {
    id: 'lobo-corvo', src: 'galeria/lobo-corvo.webp', w: 1254, h: 1254,
    title: 'Lobo e corvo', styles: ['nordico', 'blackwork'], artist: null,
    alt: 'Tatuagem de lobo e corvo em preto e cinza no braço',
  },
  {
    id: 'guerreiro-nordico', src: 'galeria/guerreiro-nordico.webp', w: 1254, h: 1254,
    title: 'Guerreiro nórdico', styles: ['nordico', 'dark'], artist: null,
    alt: 'Tatuagem de guerreiro nórdico com elmo e um olho em azul no antebraço',
  },
  {
    id: 'corvos-em-voo', src: 'galeria/corvos-em-voo.webp', w: 1148, h: 1370,
    title: 'Corvos em voo', styles: ['nordico', 'blackwork'], artist: null,
    alt: 'Bando de corvos em voo tatuados em preto ao longo do braço',
  },
  {
    id: 'medico-da-peste', src: 'galeria/medico-da-peste.webp', w: 1153, h: 1364,
    title: 'Médico da peste com lanterna', styles: ['dark'], artist: null,
    alt: 'Tatuagem de médico da peste com chapéu, máscara de bico e lanterna',
  },
  {
    id: 'dragao-katana', src: 'galeria/dragao-katana.webp', w: 1283, h: 1226,
    title: 'Serpente, dragão e katana', styles: ['oriental'], artist: null,
    alt: 'Tatuagem de serpente e dragão enrolados em uma katana no antebraço',
  },
  {
    id: 'dragao-lendo', src: 'galeria/dragao-lendo.webp', w: 1254, h: 1254,
    title: 'Dragãozinho lendo', styles: [], artist: null,
    alt: 'Tatuagem de um dragãozinho azul lendo um livro',
  },
  {
    id: 'runas-minimalistas', src: 'galeria/runas-minimalistas.webp', w: 1254, h: 1254,
    title: 'Runas minimalistas', styles: ['runas', 'fineline'], artist: null,
    alt: 'Sequência curta de runas em traço fino no antebraço',
  },
  {
    id: 'geometria-runica', src: 'galeria/geometria-runica.webp', w: 1254, h: 1254,
    title: 'Geometria rúnica', styles: ['runas', 'nordico'], artist: null,
    alt: 'Composição geométrica com símbolos rúnicos em linha vertical no antebraço',
  },
];

// Seleção da home (ordem editorial); a galeria completa mostra os 19.
export const featuredIds = [
  'costas-nordico-celta', 'lobo-corvo', 'guerreiro-alado', 'medico-da-peste',
  'oni-chamas', 'retrato-gotico', 'corvo-costas', 'dragao-katana',
];

export const artistName = (id: ArtistId | null) =>
  id ? artists.find((a) => a.id === id)?.name ?? '' : 'Asgard Tattoo Studio';

/* ---------- Estúdio ---------- */
export const studioPhotos = [
  { src: 'estudio/fachada.webp', w: 1254, h: 1254, alt: 'Fachada da Asgard Tattoo com letreiro e tatuador à porta' },
  { src: 'estudio/estacoes-01.webp', w: 1234, h: 1275, alt: 'Estações de trabalho do estúdio com macas e quadros nas paredes' },
  { src: 'estudio/estacoes-02.webp', w: 1208, h: 1302, alt: 'Outra vista das estações de trabalho, com decoração nórdica' },
  { src: 'estudio/decoracao-medieval.webp', w: 1219, h: 1290, alt: 'Canto de decoração temática com crânios, chifres e objetos medievais' },
  { src: 'estudio/recepcao.webp', w: 1223, h: 1286, alt: 'Recepção com balcão de madeira, piso xadrez e sofá' },
];

/* ---------- Avaliações (trechos literais do material; reticências = cortes) ---------- */
export type Review = { name: string; text: string; excerpt: boolean };
export const reviews: Review[] = [
  {
    name: 'Fernando Beraldi', excerpt: true,
    text: 'Ambiente descontraido...boa musica...vararias tattoos executadas por todos os proficionais e muito satisfeito com todas... falo isso com propriedade pois frequento o Studio a mais de 15 anos e todas as tatuagens que fiz foram neste local... …',
  },
  {
    name: 'Luana Amaral', excerpt: false,
    text: 'Amei minha experiência com a Ana! Desde o atendimento até o resultado da tatuagem, tudo foi perfeito. Ela foi super atenciosa, cuidadosa e caprichosa em cada detalhe. A tatuagem ficou ainda mais linda do que eu imaginava! ❤️',
  },
  {
    name: 'Luma Coury', excerpt: false,
    text: 'Melhor studio de tatuagem desse país, venho toda vez de Itajai em Santa Catarina para tatuar. Atendimento 100%, ambiente 100%, localização boa, profissionais simpaticos e flexiveis a sua necessidade. Fazem todos estilos imaginaveis de arte. Eles te ajudam a melhorar ainda mais a sua ideia e criar uma arte so sua, do seu jeito ❤️',
  },
  {
    name: 'rod', excerpt: false,
    text: 'ótimo atendimento e excelentes profissionais, fiz minhas tatuagens nos braços, costas e mão e recomendo muito. ótimo preço e serviço de qualidade incrível',
  },
  {
    name: 'Luana Alk', excerpt: true,
    text: 'Cliente ,amiga!!! Admiradora de todos os trabalhos,inclusive tenho uma tattoo top,personalizada por um dos melhores tatuadores de Curitiba, Chris Hammerhand . …',
  },
  {
    name: 'André Saldanha', excerpt: false,
    text: 'Minha segunda tattoo nesse estúdio... Pretendo voltar muitas mais vezes!...Trabalho diferenciado...experiência excelente!... Superou minhas expectativas! Atencioso, talentoso e cuidadoso com os detalhes e entrega o que o cliente quer!...Super recomendo!',
  },
  {
    name: 'Paulo Ricardo', excerpt: false,
    text: 'Precisei de um curativo nas costas, minha tatuagem foi feita com outro profissional em outro estúdio. Fui atendido com muita simpatia pelo Cris, Gih e Sylvie. Me atenderam como se eu fosse cliente deles mesmo. Espaço impecável, e profissionais extremamente talentosos e simpáticos.',
  },
  {
    name: 'Allan Ferreira', excerpt: true,
    text: 'Sensacional equipe nota mil , se curte tattoo,rock e café 🤟🏻Fora a janger que não pode faltar …',
  },
  {
    name: 'Karine Gomes', excerpt: false,
    text: 'Moro em Balneário Camboriú/SC, mas não abro mão de tatuar com Chris no estúdio Asgard em Curitiba/PR, traço fino e preciso, além de talento tem amor envolvido... Aqui fala uma cliente muito satisfeita!',
  },
  {
    name: 'Luiz Antonio', excerpt: false,
    text: 'Um ótimo trabalho com ótimos profissionais\n\nArte incrível e a conversa melhor ainda',
  },
  {
    name: 'Fabiano Marcelino', excerpt: true,
    text: 'Tava com um maori que não me dava orgulho, troquei uma ideia com o mestre Chris e pensei em dar uma incrementada ...dei a ideia de um leão e ele brotou com a seguinte imagem...se liguem no resultado, fiel a prova 🤘🏻😎...show , mestre da restauração! …',
  },
];

/* ---------- Cuidados (VALIDAR com o estúdio antes de publicar) ---------- */
export type CareIcon = 'bandage' | 'droplet' | 'jar' | 'hand' | 'waves' | 'sun' | 'eye' | 'chat';
export const careSteps: { icon: CareIcon; title: string; text: string }[] = [
  { icon: 'bandage', title: 'Curativo inicial', text: 'Mantenha a proteção aplicada no estúdio pelo tempo que seu tatuador indicar.' },
  { icon: 'droplet', title: 'Lavagem suave', text: 'Água morna, sabonete neutro e mãos limpas. Seque com toques leves, sem esfregar.' },
  { icon: 'jar', title: 'Creme indicado', text: 'Camada fina do produto recomendado pelo tatuador. O excesso abafa a pele.' },
  { icon: 'hand', title: 'Sem coçar', text: 'Não coce nem arranque as casquinhas. Elas saem sozinhas, e a tinta não falha.' },
  { icon: 'waves', title: 'Longe da água', text: 'Evite piscina, mar e rio até cicatrizar. Banho rápido de chuveiro segue liberado.' },
  { icon: 'sun', title: 'Proteção solar', text: 'Nada de sol direto durante a cicatrização. Protetor solar só depois de cicatrizada, conforme orientação profissional.' },
  { icon: 'eye', title: 'Observe a pele', text: 'Vermelhidão leve e sensibilidade nos primeiros dias são comuns. Acompanhe a evolução.' },
  { icon: 'chat', title: 'Fale com seu tatuador', text: 'Cada pele e cada trabalho têm particularidades. Na dúvida, chame o estúdio.' },
];

/* ---------- FAQ (só logística confirmada) ---------- */
export const faq = [
  {
    q: 'Como peço um orçamento?',
    a: 'Use o planejador desta página ou chame direto no WhatsApp. Conte a ideia, a região do corpo e o tamanho aproximado. O valor é passado pelo estúdio na conversa, depois de entender o projeto.',
  },
  {
    q: 'Como escolho o artista?',
    a: 'Veja os portfólios do Christiano e da Sylvie e escolha pelo traço que mais conversa com a sua ideia. Se ainda não souber, marque “sem preferência” e o estúdio ajuda a indicar.',
  },
  {
    q: 'Como envio minhas referências?',
    a: 'Depois de iniciar a conversa no WhatsApp, envie as imagens por lá. O formulário do site não anexa arquivos.',
  },
  {
    q: 'Onde fica e quando funciona?',
    a: `R. Comendador Araújo, 110, loja 03, no Centro de Curitiba. Terça a sábado das 11h às 20h, domingo das 11h às 15h, fechado na segunda. Em feriados, confirme antes pelo WhatsApp.`,
  },
  {
    q: 'Quais cuidados terei depois?',
    a: 'O guia de cuidados acima resume o essencial. Seu tatuador passa as orientações específicas para o seu trabalho no dia da sessão.',
  },
];
