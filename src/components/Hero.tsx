import { useCallback, useEffect, useRef } from 'react';
import { ArrowUpLeft, Layers } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/studioData';
import { AbyssalInkCanvas } from './AbyssalInkCanvas';
import { EngravedScene } from './EngravedScene';

export function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const headlineAnchorRef = useRef<HTMLHeadingElement | null>(null);
  const taglineAnchorRef = useRef<HTMLParagraphElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const titleWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = titleWrapRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (typeof el.animate !== 'function') return;
    const anim = el.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 700,
      delay: 250,
      easing: 'cubic-bezier(0.3, 0, 0.4, 1)',
      fill: 'backwards',
    });
    return () => anim.cancel();
  }, []);

  useEffect(() => {
    const updateRingVar = () => {
      const s = Math.min(window.innerWidth / 1440, window.innerHeight / 968);
      const ringSize = Math.max(46, Math.round(70 * Math.max(0.75, s)));
      document.documentElement.style.setProperty('--ring', `${ringSize}px`);
    };
    updateRingVar();
    window.addEventListener('resize', updateRingVar);
    return () => window.removeEventListener('resize', updateRingVar);
  }, []);

  const handleRingMove = useCallback((x: number, y: number, visible: boolean) => {
    const ring = ringRef.current;
    if (!ring) return;
    if (visible) {
      ring.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      ring.style.opacity = '1';
    } else {
      ring.style.opacity = '0';
    }
  }, []);

  return (
    <section
      id="top"
      ref={heroRef}
      className="paper-grain relative flex h-[100dvh] w-full flex-col justify-between overflow-hidden"
      style={{ touchAction: 'none' }}
    >
      {/* Layer 1: Primary Copy (covered by liquid #27286A ink to reveal hidden layer) */}
      <div className="relative z-0 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pb-14 pt-28 sm:px-8 lg:pt-32">
        <div ref={titleWrapRef} className="max-w-2xl">
          <h1
            ref={headlineAnchorRef}
            aria-label="غرق در طراحی — ادمان گرافیک"
            className="select-none"
          >
            <span className="abyssal-extrude block text-[3.5rem] font-black leading-[1.12] tracking-tight sm:text-[5.25rem] lg:text-[6.75rem]">
              غرق در
            </span>
            <span className="abyssal-extrude mt-1 block text-[4rem] font-black leading-[1.12] tracking-tight sm:text-[6rem] lg:text-[7.75rem]">
              طراحی
            </span>
          </h1>

          <p
            ref={taglineAnchorRef}
            className="mt-7 max-w-lg text-base font-medium leading-8 text-[#27286A] sm:mt-9 sm:text-lg"
          >
            بیشتر برندها هرگز آن‌گونه که باید دیده نمی‌شوند؛
            <br className="hidden sm:inline" /> و دقیقاً در همان عمقِ جزئیات است که ما هویت شما را
            می‌سازیم.
          </p>

          <p className="mt-3.5 text-sm font-semibold tracking-wide text-[#27286A]/80">
            {STUDIO_CONTACT.brandName} · استودیو تخصصی هویت بصری، بسته‌بندی و گرافیک · +۱۲۰ پروژه
            اجراشده
          </p>
        </div>
      </div>

      {/* Layer 2: WebGL2 Gooey #27286A Ink Metaballs + Corner Blobs + Stars + Hidden Reveal Layer */}
      <AbyssalInkCanvas
        containerRef={heroRef}
        headlineAnchorRef={headlineAnchorRef}
        taglineAnchorRef={taglineAnchorRef}
        onRingMove={handleRingMove}
      />

      {/* Layer 3: Fine-Art Engraved Studio Artifacts (Always ABOVE the ink) */}
      <EngravedScene />

      {/* Layer 3.5: Hero Action Anchors Opening Dedicated Pages in New Browser Tabs */}
      <div className="pointer-events-none relative z-30 mx-auto w-full max-w-7xl px-5 pb-8 sm:px-8 sm:pb-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="pointer-events-auto flex flex-wrap items-center gap-3">
            <a
              href="#portfolio"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ink inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-6 py-3 text-sm font-bold sm:text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#27286A]"
            >
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span>مشاهده نمونه‌کارها</span>
            </a>

            <a
              href="#order"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sand-outline inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-6 py-3 text-sm font-bold sm:text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#27286A]"
            >
              <span>شروع همکاری</span>
              <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#services"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-[48px] shrink-0 items-center justify-center whitespace-nowrap rounded-xl border border-[#27286A]/25 bg-[#FBF7F4]/80 px-5 py-3 text-sm font-bold text-[#27286A] backdrop-blur-xs transition-colors hover:bg-[#D5D7F8]/60 sm:inline-flex"
            >
              پکیج‌ها و تعرفه‌ها
            </a>
          </div>

          <p className="hidden rounded-lg bg-[#FBF7F4]/90 px-3.5 py-1.5 text-xs font-semibold text-[#27286A]/85 backdrop-blur-xs lg:block">
            ماوس را روی صفحه حرکت دهید تا جوهر لایه پنهان را آشکار کند
          </p>
        </div>
      </div>

      {/* Layer 5: Difference-blend thin cursor outline ring */}
      <div ref={ringRef} aria-hidden="true" className="cursor-ring" />
    </section>
  );
}
