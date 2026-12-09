// Gera miniaturas WebP (largura 720) a partir das imagens originais, sem recorte.
// Os originais ficam intactos e continuam sendo usados no lightbox.
import sharp from 'sharp';
import { readdirSync, statSync, mkdirSync, existsSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';

const root = 'public/assets';
const out = 'public/thumbs';
const skip = ['identidade'];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const file = join(dir, name);
    if (statSync(file).isDirectory()) {
      if (!skip.includes(name)) walk(file);
      continue;
    }
    if (!file.endsWith('.webp')) continue;
    const target = join(out, relative(root, file));
    if (existsSync(target)) continue;
    mkdirSync(dirname(target), { recursive: true });
    sharp(file).resize({ width: 720, withoutEnlargement: true }).webp({ quality: 80 }).toFile(target)
      .then(() => console.log('thumb', target));
  }
}
walk(root);
mkdirSync('public/icons', { recursive: true });
const crest = join(root, 'identidade/asgard-brasao.webp');
sharp(crest).resize(64).png().toFile('public/icons/favicon-64.png');
sharp(crest).resize(180).png().toFile('public/icons/apple-touch-icon.png');
sharp(crest).resize(160).webp({ quality: 88 }).toFile('public/icons/brasao-160.webp');
sharp(crest).resize(1200, 630, { fit: 'contain', background: '#151311' }).jpeg({ quality: 82 }).toFile('public/icons/og-image.jpg');
