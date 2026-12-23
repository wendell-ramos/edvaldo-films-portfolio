import { copyFile, lstat, mkdir, readFile } from 'node:fs/promises';
import { behindScenes, logo, manifesto, opening, projects, services, stills } from '../src/data/portfolio.js';

const media = new Set([
  logo, manifesto.image, opening.mobile, opening.video, opening.poster,
  ...[...projects, ...behindScenes].flatMap(({ video, poster }) => [video, poster]),
  ...services.map(service => service.image),
  ...stills.map(still => still.src),
  './media/edvaldo-films-brand.jpg',
  './media/edvaldo-films-social.jpg',
]);

// Flag common metadata containers for review, without logging their contents.
// This is a precaution, not a full metadata parser or a replacement for export checks.
export function checkMediaMetadata(file, bytes) {
  const markers = file.endsWith('.mp4')
    ? ['\xa9xyz', 'com.apple.quicktime.location', 'GPSCoordinates', 'loci\0\0\0\0']
    : ['Exif\0\0', 'eXIf', 'EXIF', 'Photoshop 3.0'];
  markers.push('GPSLatitude', 'GPSLongitude', 'GPSPosition', 'xmp:Location');
  if (markers.some(marker => bytes.includes(marker, 0, 'latin1'))) {
    throw new Error('Revise os metadados e exporte uma cópia sem dados privados: ' + file);
  }
}

export function publicFiles() {
  const files = ['favicon.png', 'edvaldo.svg', 'robots.txt', 'sitemap.xml'];
  for (const path of media) {
    if (!/^\.\/media\/[a-z0-9_-]+\.(?:jpg|png|webp|mp4)$/.test(path)) {
      throw new Error('Caminho de mídia inválido: ' + path);
    }
    files.push(path.slice(2));
  }
  return files;
}

export async function copyPublicFiles() {
  for (const dir of ['public', 'public/media']) {
    if (!(await lstat(dir)).isDirectory()) throw new Error('Pasta inválida: ' + dir);
  }
  await mkdir('dist/media', { recursive: true });
  for (const file of publicFiles()) {
    const source = 'public/' + file;
    if (!(await lstat(source)).isFile()) throw new Error('Arquivo inválido: ' + source);
    if (file.startsWith('media/')) checkMediaMetadata(file, await readFile(source));
    await copyFile(source, 'dist/' + file);
  }
}
