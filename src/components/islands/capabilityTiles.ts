import { capabilities } from '@/data/content';

const SANS = '"Plus Jakarta Sans Variable", sans-serif';
const MONO = '"JetBrains Mono", monospace';

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number) {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(' ')) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/**
 * Renders each capability as a square typographic texture for the
 * InfiniteMenu sphere. There is no photography for these disciplines, so the
 * tiles carry the real index, title and tags in the site's own type.
 */
export async function buildCapabilityTiles(size = 512): Promise<string[]> {
  await Promise.all([
    document.fonts.load(`600 72px ${SANS}`),
    document.fonts.load(`400 24px ${MONO}`),
  ]).catch(() => undefined);

  return capabilities.map((cap) => {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    const pad = size * 0.11;

    ctx.fillStyle = '#121216';
    ctx.fillRect(0, 0, size, size);

    ctx.strokeStyle = 'rgba(255,255,255,0.10)';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, size - 2, size - 2);

    ctx.fillStyle = '#a78bfa';
    ctx.font = `500 ${size * 0.052}px ${MONO}`;
    ctx.textBaseline = 'top';
    ctx.fillText(cap.index, pad, pad);

    ctx.fillStyle = '#86868f';
    ctx.textAlign = 'right';
    ctx.fillText('/ 08', size - pad, pad);
    ctx.textAlign = 'left';

    const titleSize = size * 0.125;
    ctx.font = `600 ${titleSize}px ${SANS}`;
    ctx.fillStyle = '#ffffff';
    ctx.textBaseline = 'alphabetic';
    const lines = wrap(ctx, cap.title, size - pad * 2);
    const lineHeight = titleSize * 1.02;
    const tagsY = size - pad;
    let y = tagsY - size * 0.11 - (lines.length - 1) * lineHeight;
    for (const line of lines) {
      ctx.fillText(line, pad, y);
      y += lineHeight;
    }

    ctx.font = `400 ${size * 0.045}px ${MONO}`;
    ctx.fillStyle = '#86868f';
    ctx.fillText(cap.tags.join('  ·  ').toUpperCase(), pad, tagsY);

    return canvas.toDataURL('image/png');
  });
}
