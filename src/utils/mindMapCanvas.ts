import { pickText } from '../types/study';
import type { LanguageMode, MindMapColorKey, StudyPack } from '../types/study';

const BRANCH_PALETTE: Record<
  MindMapColorKey,
  { fill: string; stroke: string; title: string }
> = {
  blue: { fill: '#EFF6FF', stroke: '#2563EB', title: '#1E3A8A' },
  emerald: { fill: '#ECFDF5', stroke: '#059669', title: '#065F46' },
  amber: { fill: '#FFFBEB', stroke: '#D97706', title: '#92400E' },
  violet: { fill: '#F5F3FF', stroke: '#7C3AED', title: '#5B21B6' },
  rose: { fill: '#FFF1F2', stroke: '#E11D48', title: '#9F1239' },
};

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) break;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  if (lines.length > maxLines) {
    lines.length = maxLines;
  }
  return lines;
}

export function downloadMindMapAsPng(studyPack: StudyPack, languageMode: LanguageMode): void {
  const width = 1400;
  const height = 920;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = '#E2E8F0';
  for (let gx = 28; gx < width; gx += 32) {
    for (let gy = 28; gy < height; gy += 32) {
      ctx.beginPath();
      ctx.arc(gx, gy, 1.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.fillStyle = '#1E3A8A';
  ctx.font = '700 28px "Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif';
  ctx.fillText('GyanDrishti AI — Visual Mind-Map', 48, 56);

  ctx.fillStyle = '#475569';
  ctx.font = '500 16px "Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif';
  ctx.fillText(
    `${studyPack.title}  ·  ${studyPack.classLevel}  ·  ${studyPack.subject}`,
    48,
    84
  );

  const cx = width / 2;
  const cy = 475;
  const centerW = 280;
  const centerH = 128;

  const positions = [
    { x: 56, y: 140, w: 390, h: 190 },
    { x: 954, y: 140, w: 390, h: 190 },
    { x: 56, y: 390, w: 390, h: 190 },
    { x: 954, y: 390, w: 390, h: 190 },
    { x: 470, y: 675, w: 460, h: 175 },
  ];

  const branches = studyPack.mindMap.branches.slice(0, 5);

  branches.forEach((branch, idx) => {
    const pos = positions[idx];
    if (!pos) return;
    const palette = BRANCH_PALETTE[branch.colorKey] ?? BRANCH_PALETTE.blue;
    const targetX =
      idx === 4 ? pos.x + pos.w / 2 : pos.x < cx ? pos.x + pos.w : pos.x;
    const targetY = idx === 4 ? pos.y : pos.y + pos.h / 2;

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    const midX = (cx + targetX) / 2;
    ctx.bezierCurveTo(midX, cy, midX, targetY, targetX, targetY);
    ctx.strokeStyle = palette.stroke;
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(targetX, targetY, 5, 0, Math.PI * 2);
    ctx.fillStyle = palette.stroke;
    ctx.fill();
  });

  drawRoundedRect(ctx, cx - centerW / 2, cy - centerH / 2, centerW, centerH, 20);
  ctx.fillStyle = '#1E3A8A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#93C5FD';
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.font = '700 22px "Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif';
  const centerTitleLines = wrapTextLines(ctx, studyPack.mindMap.centerLabel, centerW - 32, 2);
  centerTitleLines.forEach((line, i) => {
    ctx.fillText(line, cx, cy - 12 + i * 28);
  });

  ctx.fillStyle = '#DBEAFE';
  ctx.font = '500 14px "Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif';
  ctx.fillText(pickText(studyPack.mindMap.centerSublabel, languageMode), cx, cy + 40);

  ctx.textAlign = 'left';
  branches.forEach((branch, idx) => {
    const pos = positions[idx];
    if (!pos) return;
    const palette = BRANCH_PALETTE[branch.colorKey] ?? BRANCH_PALETTE.blue;

    drawRoundedRect(ctx, pos.x, pos.y, pos.w, pos.h, 16);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = palette.stroke;
    ctx.stroke();

    drawRoundedRect(ctx, pos.x + 1, pos.y + 1, pos.w - 2, 42, 15);
    ctx.fillStyle = palette.fill;
    ctx.fill();

    ctx.fillStyle = palette.title;
    ctx.font = '700 16px "Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif';
    ctx.fillText(`${branch.title} (${branch.hindiTitle})`, pos.x + 18, pos.y + 28);

    ctx.fillStyle = '#1E293B';
    ctx.font = '600 13.5px "Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif';
    const summaryText = pickText(branch.summary, languageMode);
    const summaryLines = wrapTextLines(ctx, summaryText, pos.w - 36, 2);
    let cursorY = pos.y + 66;
    for (const line of summaryLines) {
      ctx.fillText(line, pos.x + 18, cursorY);
      cursorY += 20;
    }

    ctx.fillStyle = '#475569';
    ctx.font = '400 12.5px "Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif';
    for (const pt of branch.points.slice(0, 2)) {
      const ptLines = wrapTextLines(ctx, `• ${pickText(pt, languageMode)}`, pos.w - 36, 2);
      for (const line of ptLines) {
        if (cursorY < pos.y + pos.h - 14) {
          ctx.fillText(line, pos.x + 18, cursorY);
          cursorY += 18;
        }
      }
    }
  });

  ctx.fillStyle = '#64748B';
  ctx.font = '500 13px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(
    'GyanDrishti AI (ज्ञानदृष्टि AI) • Built Solo by Prince Vishwakarma for Next-Gen Innovators Challenge 2.0 (NIC 2.0)',
    width / 2,
    height - 26
  );

  const slug = studyPack.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  const link = document.createElement('a');
  link.download = `gyandrishti-mindmap-${slug || 'concept'}.png`;
  link.href = canvas.toDataURL('image/png');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
