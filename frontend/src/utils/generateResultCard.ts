import type { FinalReport } from '../types/game';

const WIDTH = 1080;
const HEIGHT = 1350;

export async function generateResultCardCanvas(
  report: FinalReport,
  hostName: string,
  guestName: string
): Promise<HTMLCanvasElement> {
  const canvas = document.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not get canvas context');

  ctx.fillStyle = '#0E0D18';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  const glow = ctx.createRadialGradient(540, 310, 20, 540, 310, 520);
  glow.addColorStop(0, 'rgba(155, 124, 255, 0.34)');
  glow.addColorStop(1, 'rgba(155, 124, 255, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 44px "Inter", system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('SYNQ', 72, 92);

  ctx.fillStyle = '#B8B4D4';
  ctx.font = '700 22px "Inter", system-ui, sans-serif';
  ctx.fillText('ONE SIGNAL · TWO MINDS', 72, 130);

  ctx.fillStyle = '#181625';
  roundRect(ctx, 72, 185, 936, 1030, 48);
  ctx.fill();
  ctx.strokeStyle = 'rgba(155, 124, 255, 0.32)';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#B8B4D4';
  ctx.font = '700 24px "Inter", system-ui, sans-serif';
  ctx.fillText(`${hostName.toUpperCase()} × ${guestName.toUpperCase()}`, WIDTH / 2, 260);

  ctx.fillStyle = '#9B7CFF';
  ctx.font = '900 160px "Inter", system-ui, sans-serif';
  ctx.fillText(`${report.matchPercentage}%`, WIDTH / 2, 485);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 28px "Inter", system-ui, sans-serif';
  ctx.fillText('FREQUENCY', WIDTH / 2, 545);

  ctx.fillStyle = '#43D9C4';
  ctx.font = '800 26px "Inter", system-ui, sans-serif';
  ctx.fillText(report.overallVibe || 'ONE SIGNAL', WIDTH / 2, 660);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 46px "Inter", system-ui, sans-serif';
  wrapText(ctx, report.headline || 'One signal, two minds', WIDTH / 2, 755, 760, 58);

  ctx.fillStyle = '#B8B4D4';
  ctx.font = '600 26px "Inter", system-ui, sans-serif';
  wrapText(ctx, report.finalVerdict || 'Your instincts are beautifully connected.', WIDTH / 2, 935, 760, 38);

  const statY = 1070;
  const stats = [
    `${report.completedQuestions}/${report.totalQuestions}`,
    `${Math.round((report.matchPercentage / 100) * report.completedQuestions)} sync`,
    report.isPartial ? 'Partial' : 'Complete',
  ];
  stats.forEach((value, index) => {
    const x = 210 + index * 330;
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 34px "Inter", system-ui, sans-serif';
    ctx.fillText(value, x, statY);
    ctx.fillStyle = '#B8B4D4';
    ctx.font = '700 18px "Inter", system-ui, sans-serif';
    ctx.fillText(index === 0 ? 'ROUNDS' : index === 1 ? 'SYNC' : 'SIGNAL', x, statY + 34);
  });

  ctx.fillStyle = '#B8B4D4';
  ctx.font = '700 20px "Inter", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('PLAY SYNQ · TWO MINDS, ONE SIGNAL', WIDTH / 2, 1270);

  return canvas;
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + width, y, x + width, y + height, radius);
  ctx.arcTo(x + width, y + height, x, y + height, radius);
  ctx.arcTo(x, y + height, x, y, radius);
  ctx.arcTo(x, y, x + width, y, radius);
  ctx.closePath();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
) {
  const words = text.split(' ');
  let line = '';
  let currentY = y;
  for (let index = 0; index < words.length; index++) {
    const testLine = `${line}${words[index]} `;
    if (ctx.measureText(testLine).width > maxWidth && index > 0) {
      ctx.fillText(line.trim(), x, currentY);
      line = `${words[index]} `;
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, currentY);
}

export async function downloadResultCard(
  report: FinalReport,
  hostName: string,
  guestName: string
): Promise<void> {
  const canvas = await generateResultCardCanvas(report, hostName, guestName);
  const link = document.createElement('a');
  link.href = canvas.toDataURL('image/png');
  link.download = `synq-${report.matchPercentage}pct.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export async function shareResultCard(
  report: FinalReport,
  hostName: string,
  guestName: string
): Promise<boolean> {
  const canvas = await generateResultCardCanvas(report, hostName, guestName);
  return new Promise((resolve) => {
    canvas.toBlob(async (blob) => {
      if (!blob) return resolve(false);
      const file = new File([blob], 'synq-result.png', { type: 'image/png' });
      const text = `THIS OR THAT — ${hostName} × ${guestName}\nFrequency: ${report.matchPercentage}%\n${report.headline}\nPlay free: ${window.location.origin}`;
      if (navigator.canShare?.({ files: [file] })) {
        try {
          await navigator.share({ title: 'THIS OR THAT — Free Online Game', text, files: [file] });
          return resolve(true);
        } catch (err) {
          if ((err as Error).name === 'AbortError') return resolve(false);
        }
      }
      if (navigator.share) {
        try {
          await navigator.share({ title: 'THIS OR THAT — Free Online Game', text, url: window.location.origin });
          return resolve(true);
        } catch (err) {
          if ((err as Error).name === 'AbortError') return resolve(false);
        }
      }
      resolve(false);
    }, 'image/png');
  });
}
