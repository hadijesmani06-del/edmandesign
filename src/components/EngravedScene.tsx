import { useEffect, useRef } from 'react';

function buildExpoKeyframes(
  startX: number,
  startY: number,
  startScale: number,
  tau: number,
  durationSec: number
): Keyframe[] {
  const frames: Keyframe[] = [];
  const steps = 48;
  const denom = 1 - Math.exp(-durationSec / tau);
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * durationSec;
    const p = (1 - Math.exp(-t / tau)) / denom;
    const x = startX * (1 - p);
    const y = startY * (1 - p);
    const s = startScale + (1 - startScale) * p;
    frames.push({
      transform: `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${s.toFixed(4)})`,
    });
  }
  return frames;
}

function buildSweepArcKeyframes(): Keyframe[] {
  const frames: Keyframe[] = [];
  const steps = 48;
  const durationSec = 2.8;
  const denomX = 1 - Math.exp(-durationSec / 0.38);
  const denomY = 1 - Math.exp(-durationSec / 0.6);
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * durationSec;
    const jx = (1 - Math.exp(-t / 0.38)) / denomX;
    const jy = (1 - Math.exp(-t / 0.6)) / denomY;
    const x = 320 * (1 - jx);
    const y = 125 * (1 - jy);
    const s = 0.55 + 0.45 * jy;
    frames.push({
      transform: `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${s.toFixed(4)})`,
    });
  }
  return frames;
}

export function EngravedScene() {
  const sculptureRef = useRef<HTMLDivElement | null>(null);
  const penRef = useRef<HTMLDivElement | null>(null);
  const compassRef = useRef<HTMLDivElement | null>(null);
  const atelierRef = useRef<HTMLDivElement | null>(null);
  const sealRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const anims: Animation[] = [];
    const run = (el: HTMLDivElement | null, keyframes: Keyframe[], durationMs: number) => {
      if (!el || typeof el.animate !== 'function') return;
      anims.push(
        el.animate(keyframes, {
          duration: durationMs,
          delay: 150,
          easing: 'linear',
          fill: 'backwards',
        })
      );
    };

    run(sculptureRef.current, buildExpoKeyframes(-28, -135, 1.14, 1.27, 3.65), 3650);
    run(compassRef.current, buildExpoKeyframes(-20, -82, 1.08, 1.15, 3.3), 3300);
    run(sealRef.current, buildExpoKeyframes(22, -68, 1.06, 1.3, 3.6), 3600);
    run(atelierRef.current, buildExpoKeyframes(0, -22, 1.0, 0.45, 1.4), 1400);
    run(penRef.current, buildSweepArcKeyframes(), 2800);

    return () => {
      anims.forEach((a) => a.cancel());
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden select-none"
    >
      {/* 1. Classical Sculptural Bust & Botanical Etching Plate (Focal Left Anchor in RTL) */}
      <div
        ref={sculptureRef}
        className="absolute left-[4.5%] top-[14%] hidden w-[230px] md:block lg:left-[5.5%] lg:top-[13%] lg:w-[275px] xl:w-[305px]"
        style={{ willChange: 'transform' }}
      >
        <div className="overflow-hidden rounded-[26px] border border-[#27286A]/20 bg-[#FBF7F4] p-2 shadow-[0_22px_46px_-18px_rgba(39,40,106,0.3)] -rotate-2">
          <div className="aspect-[4/5] overflow-hidden rounded-[18px] bg-[#FBF7F4]">
            <img
              src="/src/assets/images/hero_atelier_sculpture_1797353390946.jpg"
              alt=""
              referrerPolicy="no-referrer"
              className="h-full w-full scale-[1.22] object-cover"
            />
          </div>
        </div>
      </div>

      {/* 2. Ornate Antique Calligraphy Pen & Ink Ribbons Etching (Sweeping Arc over Hero) */}
      <div
        ref={penRef}
        className="absolute left-[30%] top-[12%] w-[124px] sm:left-[34%] sm:top-[11%] sm:w-[160px] lg:left-[35%] lg:top-[12%] lg:w-[188px]"
        style={{ willChange: 'transform' }}
      >
        <div className="overflow-hidden rounded-[999px] border border-[#27286A]/22 bg-[#FBF7F4] p-2 shadow-[0_20px_42px_-16px_rgba(39,40,106,0.28)] rotate-3">
          <div className="aspect-[3/4] overflow-hidden rounded-[999px] bg-[#FBF7F4]">
            <img
              src="/src/assets/images/hero_calligraphy_pen_1797353391524.jpg"
              alt=""
              referrerPolicy="no-referrer"
              className="h-full w-full scale-[1.06] object-cover"
            />
          </div>
        </div>
      </div>

      {/* 3. Precision Architectural Drafting Compass & Geometry Plate (Lower Left-Center) */}
      <div
        ref={compassRef}
        className="absolute bottom-[11%] left-[25%] hidden w-[210px] lg:block xl:w-[245px]"
        style={{ willChange: 'transform' }}
      >
        <div className="overflow-hidden rounded-2xl border border-[#27286A]/20 bg-[#FBF7F4] p-1.5 shadow-[0_18px_38px_-14px_rgba(39,40,106,0.28)] rotate-2">
          <div className="aspect-[4/3] overflow-hidden rounded-xl bg-[#FBF7F4]">
            <img
              src="/src/assets/images/hero_drafting_compass_1797353394010.jpg"
              alt=""
              referrerPolicy="no-referrer"
              className="h-full w-full scale-[1.05] object-cover"
            />
          </div>
        </div>
      </div>

      {/* 4. Letterpress Swatch Fan & Atelier Still-Life Etching (Bottom-Left over Ink Blob) */}
      <div
        ref={atelierRef}
        className="absolute bottom-5 left-4 w-[150px] sm:bottom-8 sm:left-8 sm:w-[195px] lg:w-[225px]"
        style={{ willChange: 'transform' }}
      >
        <div className="overflow-hidden rounded-2xl border border-[#27286A]/25 bg-[#FBF7F4] p-1.5 shadow-[0_20px_42px_-14px_rgba(39,40,106,0.34)] -rotate-3">
          <div className="aspect-[4/3] overflow-hidden rounded-xl bg-[#FBF7F4]">
            <img
              src="/src/assets/images/hero_pantone_atelier_1797353395828.jpg"
              alt=""
              referrerPolicy="no-referrer"
              className="h-full w-full scale-[1.14] object-cover"
            />
          </div>
        </div>
      </div>

      {/* 5. Official Edman Graphic Studio Medallion Seal (Bottom-Right over Ink Blob) */}
      <div
        ref={sealRef}
        className="absolute bottom-6 right-5 hidden sm:block sm:bottom-8 sm:right-8"
        style={{ willChange: 'transform' }}
      >
        <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#FBF7F4]/85 bg-[#27286A] p-3 shadow-[0_18px_36px_-12px_rgba(39,40,106,0.45)] ring-4 ring-[#27286A]/35 lg:h-28 lg:w-28">
          <img
            src="/assets/aistudio/logo_edman_dd12eab9.png"
            alt=""
            className="h-full w-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}
