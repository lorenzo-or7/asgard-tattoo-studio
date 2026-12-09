/* Ícones de marcas e utilitários em SVG inline (lucide não inclui marcas). Todos decorativos:
   o nome acessível fica no link/botão que os contém. */
type P = { size?: number; className?: string };

const base = (size = 18) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  'aria-hidden': true as const,
  focusable: false as const,
});

export const IconInstagram = ({ size, className }: P) => (
  <svg {...base(size)} className={className} fill="none" stroke="currentColor" strokeWidth={1.6}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
    <circle cx="12" cy="12" r="3.9" />
    <circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

export const IconTikTok = ({ size, className }: P) => (
  <svg {...base(size)} className={className} fill="currentColor">
    <path d="M16.6 3c.3 2.3 1.6 3.8 3.9 4v2.6c-1.4.1-2.7-.3-3.9-1.1v5.8c0 3.6-2.6 6.2-6 6.2a5.9 5.9 0 0 1-6-6c0-3.6 3-6.3 6.8-5.8v2.8c-1.9-.4-3.9.8-3.9 3 0 1.7 1.3 3 3 3 1.8 0 3.1-1.3 3.1-3.5V3h3Z" />
  </svg>
);

export const IconFacebook = ({ size, className }: P) => (
  <svg {...base(size)} className={className} fill="currentColor">
    <path d="M13.4 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.6-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3Z" />
  </svg>
);

export const IconWhatsApp = ({ size, className }: P) => (
  <svg {...base(size)} className={className} fill="currentColor">
    <path d="M12 2.6a9.3 9.3 0 0 0-8 14.1L2.7 21.4l4.8-1.3A9.3 9.3 0 1 0 12 2.6Zm0 17a7.7 7.7 0 0 1-3.9-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A7.7 7.7 0 1 1 12 19.6Zm4.3-5.8c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.3 6.3 0 0 1-3.1-2.7c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.5a.9.9 0 0 0-.6.3 2.7 2.7 0 0 0-.8 2c0 1.2.9 2.3 1 2.5.1.2 1.7 2.6 4.1 3.6 1.5.7 2.1.7 2.9.6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.5-.3Z" />
  </svg>
);

export const IconStar = ({ size = 16, className }: P) => (
  <svg {...base(size)} className={className} fill="currentColor">
    <path d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9L12 2.8Z" />
  </svg>
);

export const IconGoogle = ({ size = 18, className }: P) => (
  <svg {...base(size)} className={className}>
    <path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.3-.2-1.9H12v3.7h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3Z" />
    <path fill="#34A853" d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22Z" />
    <path fill="#FBBC05" d="M6.4 14c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.4H3.1a10 10 0 0 0 0 9.2L6.4 14Z" />
    <path fill="#EA4335" d="M12 5.9c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.4L6.4 10c.8-2.4 3-4.1 5.6-4.1Z" />
  </svg>
);

export const Stars = ({ size = 16, className }: P) => (
  <span className={`stars ${className ?? ''}`} aria-hidden="true">
    {Array.from({ length: 5 }, (_, i) => (
      <IconStar key={i} size={size} />
    ))}
  </span>
);
