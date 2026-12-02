import { useEffect, useRef } from "react";

/**
 * The team portrait treatment: a blue dot-screen inside a white sticker
 * outline. Give it `src` (a cut-out PNG with a transparent background) and
 * the photo is screened; leave it out and an anonymous bust is drawn
 * instead, in one of seven hair/hood variants.
 */

const W = 232;
const H = 200;
const INK = [34, 38, 246] as const;

/** Silhouette pieces for the anonymous bust, by variant. */
function bust(v: number) {
  const head = new Path2D();
  head.ellipse(116, 88, 37, 47, 0, 0, Math.PI * 2);
  const neck = new Path2D("M100 120 L132 120 L136 156 L96 156 Z");
  const torso = new Path2D("M14 200 C 18 172, 46 156, 92 148 Q 116 160 140 148 C 186 156, 214 172, 218 200 Z");
  const hair = new Path2D();
  switch (v % 7) {
    case 0: // short, side part
      hair.addPath(new Path2D("M78 84 C 74 52, 96 34, 120 36 C 146 38, 160 56, 154 86 C 150 70, 140 60, 122 58 C 104 62, 92 60, 82 70 Z"));
      break;
    case 1: // long
      hair.addPath(new Path2D("M76 92 C 70 50, 96 32, 118 34 C 146 36, 164 56, 158 96 C 160 130, 168 150, 176 162 C 156 160, 146 150, 144 132 L 150 92 C 146 70, 132 60, 116 62 C 100 62, 88 72, 84 92 L 88 132 C 86 150, 76 160, 56 162 C 66 148, 74 130, 76 92 Z"));
      break;
    case 2: // hood
      hair.addPath(new Path2D("M60 150 C 54 100, 66 44, 116 34 C 166 44, 178 100, 172 150 C 160 144, 156 120, 154 96 C 150 62, 134 52, 116 52 C 98 52, 82 62, 78 96 C 76 120, 72 144, 60 150 Z"));
      break;
    case 3: // curly
      for (const [x, y, r] of [[86, 64, 15], [100, 50, 16], [118, 44, 17], [136, 50, 16], [150, 64, 15], [80, 82, 11], [156, 82, 11], [110, 58, 12], [128, 58, 12]])
        hair.arc(x, y, r, 0, Math.PI * 2), hair.moveTo(x + r + 20, y);
      break;
    case 4: // beanie
      hair.addPath(new Path2D("M76 80 C 76 46, 96 30, 116 30 C 136 30, 156 46, 156 80 L 158 86 L 74 86 Z"));
      break;
    case 5: // bun
      hair.addPath(new Path2D("M80 82 C 78 56, 96 44, 116 44 C 136 44, 154 56, 152 82 C 144 66, 132 62, 116 62 C 100 62, 88 66, 80 82 Z"));
      hair.ellipse(116, 34, 15, 13, 0, 0, Math.PI * 2);
      break;
    default: // buzz
      hair.addPath(new Path2D("M80 78 C 80 54, 96 42, 116 42 C 136 42, 152 54, 152 78 C 144 64, 132 58, 116 58 C 100 58, 88 64, 80 78 Z"));
  }
  return { head, neck, torso, hair, glasses: v % 7 === 6 };
}

/** Paint the bust in greys: the screen turns dark into large dots. */
function paintBust(g: CanvasRenderingContext2D, v: number) {
  const b = bust(v);
  const mask = new Path2D();
  for (const p of [b.torso, b.neck, b.head, b.hair]) mask.addPath(p);
  g.fillStyle = "rgb(150,150,150)";
  g.fill(b.torso);
  g.fillStyle = "rgb(205,205,205)";
  g.fill(b.neck);
  // chin shadow on the neck
  const chin = g.createLinearGradient(0, 120, 0, 150);
  chin.addColorStop(0, "rgba(0,0,0,.45)");
  chin.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = chin;
  g.fill(b.neck);
  g.fillStyle = "rgb(238,238,238)";
  g.fill(b.head);
  if (b.glasses) {
    g.strokeStyle = "rgb(40,40,40)";
    g.lineWidth = 3;
    for (const x of [101, 131]) {
      g.beginPath();
      g.ellipse(x, 90, 11, 9, 0, 0, Math.PI * 2);
      g.stroke();
    }
    g.beginPath();
    g.moveTo(112, 89);
    g.lineTo(120, 89);
    g.stroke();
  }
  g.fillStyle = "rgb(70,70,70)";
  g.fill(b.hair);
  // collar line
  g.strokeStyle = "rgba(0,0,0,.35)";
  g.lineWidth = 3;
  g.beginPath();
  g.moveTo(92, 150);
  g.quadraticCurveTo(116, 172, 140, 150);
  g.stroke();
  // key light from the upper left, fall-off to the right
  g.save();
  g.clip(mask);
  const light = g.createRadialGradient(92, 70, 6, 100, 90, 170);
  light.addColorStop(0, "rgba(255,255,255,.9)");
  light.addColorStop(0.5, "rgba(255,255,255,0)");
  g.fillStyle = light;
  g.fillRect(0, 0, W, H);
  const shade = g.createLinearGradient(100, 0, 220, 0);
  shade.addColorStop(0, "rgba(0,0,0,0)");
  shade.addColorStop(1, "rgba(0,0,0,.42)");
  g.fillStyle = shade;
  g.fillRect(0, 0, W, H);
  g.restore();
  return mask;
}

export function HalftonePortrait({ variant = 0, src, className = "" }: { variant?: number; src?: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let cancelled = false;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const S = 2 * dpr; // work at a fixed oversample so dots stay crisp
    const make = () => {
      const c = document.createElement("canvas");
      c.width = W * S;
      c.height = H * S;
      const g = c.getContext("2d")!;
      g.scale(S, S);
      return { c, g };
    };

    const render = (drawSource: (g: CanvasRenderingContext2D) => void) => {
      if (cancelled) return;
      // 1. the source, in greys, on a transparent ground
      const src = make();
      drawSource(src.g);
      const px = src.g.getImageData(0, 0, src.c.width, src.c.height).data;

      // 2. the sticker: the silhouette, grown by a white outline
      canvas.width = W * S;
      canvas.height = H * S;
      const out = canvas.getContext("2d")!;
      out.clearRect(0, 0, canvas.width, canvas.height);
      const grow = 6 * S;
      const steps = 24;
      for (let i = 0; i < steps; i++) {
        const a = (i / steps) * Math.PI * 2;
        out.drawImage(src.c, Math.cos(a) * grow, Math.sin(a) * grow);
      }
      out.globalCompositeOperation = "source-in";
      out.fillStyle = "#fff";
      out.fillRect(0, 0, canvas.width, canvas.height);
      out.globalCompositeOperation = "source-over";

      // 3. the dot screen, only where the source is
      const step = (src ? 2.35 : 2.9) * S;
      const maxR = step * 0.6;
      out.fillStyle = `rgb(${INK.join(",")})`;
      for (let y = step / 2; y < canvas.height; y += step) {
        const row = Math.round(y / step);
        for (let x = step / 2 + (row % 2) * (step / 2); x < canvas.width; x += step) {
          const i = (Math.floor(y) * canvas.width + Math.floor(x)) * 4;
          const alpha = px[i + 3] / 255;
          if (alpha < 0.5) continue;
          const lum = (0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2]) / 255;
          const r = maxR * Math.sqrt(Math.max(0.02, (1 - lum) ** 1.25));
          out.beginPath();
          out.arc(x, y, r, 0, Math.PI * 2);
          out.fill();
        }
      }
    };

    if (src) {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () =>
        render((g) => {
          // leave room above and at the sides for the sticker outline
          const k = Math.min((W - 20) / img.width, (H - 12) / img.height);
          const w = img.width * k;
          const h = img.height * k;
          g.filter = "grayscale(1) brightness(1.14) contrast(1.08)";
          g.drawImage(img, (W - w) / 2, H - h, w, h);
        });
      img.src = src;
    } else {
      render((g) => {
        paintBust(g, variant);
      });
    }
    return () => {
      cancelled = true;
    };
  }, [variant, src]);

  return <canvas ref={ref} className={className} style={{ width: W, height: H }} aria-hidden />;
}
