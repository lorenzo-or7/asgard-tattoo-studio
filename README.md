# Asgard Tattoo Studio · protótipo de site

Protótipo comercial (não publicado e não aprovado pelo estúdio). React 19 + TypeScript (strict) + Vite, CSS com design tokens, sem backend.

## Executar

```bash
npm install
npm run dev        # http://localhost:5181
npm run build      # gera dist/ (caminhos relativos, base './')
npm run preview    # serve o build
npm run images     # regenera miniaturas em public/thumbs (sharp; originais intactos)
```

`dist/` funciona em qualquer hospedagem estática, inclusive em subpasta. O `index.html` traz `noindex` enquanto o site for protótipo: remova antes de publicar.

## Estrutura

- `src/data/site.ts`: fonte única de contatos, horários, artistas, 19 trabalhos, avaliações, cuidados e FAQ. Itens marcados com `VALIDAR` dependem de confirmação do estúdio.
- `src/components/`: seções (Hero, Manifesto, Portfolio, Artists, Studio, Planner, Care, Reviews, Contact, Footer) e peças de UI (Lightbox, Select, BodyMap, WhatsAppFloat).
- `src/vendor/react-bits/ProfileCard/`: Profile Card do React Bits (MIT + Commons Clause, ver licença na pasta) com as alterações marcadas `ASGARD:`.
- `src/styles/`: `tokens.css` (paleta e temas), `base.css` (tipografia, botões, reveal), `sections.css`.
- `public/assets/`: WebP originais do ZIP, sem alteração. `public/thumbs/`: miniaturas de 720 px. `public/icons/`: favicon e imagem OG derivados do brasão.

## Dependências

react, react-dom, lucide-react (ISC), @fontsource-variable/archivo e @fontsource/im-fell-english (OFL). Dev: vite, @vitejs/plugin-react, typescript, sharp.


## Publicação no GitHub Pages (protótipo)

Workflow automático em `.github/workflows/pages.yml`, executado a cada push em `main`.
O Vite usa `base: "./"`, compatível com a subpasta do GitHub Pages.
O site permanece como protótipo, com `noindex` até aprovação do estúdio.
Não representa um serviço oficial já aprovado.
Consulte `COMANDOS-POWERSHELL.txt` para publicação.
