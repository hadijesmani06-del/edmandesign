import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Layers,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import { buildOrderUrl } from '../App';
import {
  CLIENT_BRANDS,
  DELIVERY_STANDARDS,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  type PortfolioCategoryId,
  type PortfolioItem,
} from '../data/studioData';
import { useOrderCart } from '../data/orderCart';
import { PortfolioArtwork } from './PortfolioArtwork';

interface PortfolioSectionProps {
  selectedProject: PortfolioItem | null;
  onSelectProject: (item: PortfolioItem | null) => void;
}

export function PortfolioSection({
  selectedProject,
  onSelectProject,
}: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const { addItem } = useOrderCart();

  const handleAddProjectToCart = (item: PortfolioItem) => {
    addItem({
      title: `طراحی مشابه: ${item.title}`,
      serviceType: item.orderServiceType,
      referenceProject: item.title,
      notes: `الهام‌گرفته از پروژه «${item.title}» (${item.categoryLabel})`,
    });
    setJustAddedId(item.id);
    window.dispatchEvent(new CustomEvent('edman-open-cart'));
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === item.id ? null : curr));
    }, 2200);
  };

  const spotlightProject = PORTFOLIO_ITEMS[0];

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PORTFOLIO_ITEMS.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.categoryId === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.client.toLowerCase().includes(q) ||
        item.industry.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onSelectProject(null);
        return;
      }
      const currentIdx = filteredItems.findIndex((p) => p.id === selectedProject.id);
      if (currentIdx === -1) return;

      if (e.key === 'ArrowLeft') {
        const nextIdx = (currentIdx + 1) % filteredItems.length;
        onSelectProject(filteredItems[nextIdx]);
      } else if (e.key === 'ArrowRight') {
        const prevIdx = (currentIdx - 1 + filteredItems.length) % filteredItems.length;
        onSelectProject(filteredItems[prevIdx]);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject, filteredItems, onSelectProject]);

  const navigateLightbox = (direction: 'next' | 'prev') => {
    if (!selectedProject || filteredItems.length <= 1) return;
    const currentIdx = filteredItems.findIndex((p) => p.id === selectedProject.id);
    const baseIdx = currentIdx === -1 ? 0 : currentIdx;
    const targetIdx =
      direction === 'next'
        ? (baseIdx + 1) % filteredItems.length
        : (baseIdx - 1 + filteredItems.length) % filteredItems.length;
    onSelectProject(filteredItems[targetIdx]);
  };

  return (
    <section id="portfolio" className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
      {/* Page Title */}
      <div className="max-w-3xl">
        <p className="text-sm font-bold text-[#27286A]/65">آرشیو و مطالعات موردی استودیو</p>
        <h2 className="mt-2 text-2xl font-black tracking-tight text-[#27286A] sm:text-4xl">
          نمونه‌کارها و کیس‌استادی‌های ادمان گرافیک
        </h2>
        <p className="mt-3 text-sm leading-7 text-[#27286A]/75 sm:text-base">
          پشت هر خروجی بصری، یک مساله واقعی کسب‌وکار، تحلیل رقبا و راهکار مهندسی‌شده وجود دارد. روی هر
          پروژه کلیک کنید تا پرونده کامل آن را ببینید یا طرح مشابه را در تب جدید سفارش دهید.
        </p>
      </div>

      {/* Featured Case Study Spotlight */}
      <div className="ink-panel mt-10 overflow-hidden rounded-3xl shadow-[0_24px_48px_-24px_rgba(39,40,106,0.45)] lg:grid lg:grid-cols-12">
        <div className="relative aspect-[16/10] bg-[#1D1E54] lg:col-span-6 lg:aspect-auto">
          <PortfolioArtwork item={spotlightProject} />
          <div className="pointer-events-none absolute right-4 top-4 flex items-center gap-2 rounded-xl border border-[#FBF7F4]/25 bg-[#27286A]/85 px-3 py-1.5 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-[#D5D7F8]" aria-hidden="true" />
            <span className="text-xs font-bold text-[#FBF7F4]">مطالعه موردی منتخب فصل</span>
          </div>
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#D5D7F8]">
              <span className="font-bold">{spotlightProject.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{spotlightProject.client}</span>
              <span aria-hidden="true">·</span>
              <span>{spotlightProject.industry}</span>
            </div>

            <h3 className="mt-3 text-xl font-black text-[#FBF7F4] sm:text-2xl">
              {spotlightProject.title}
            </h3>

            <div className="mt-5 grid grid-cols-1 gap-3.5 border-y border-[#FBF7F4]/15 py-4 sm:grid-cols-2">
              <div>
                <div className="text-[11px] font-bold text-[#D5D7F8]">چالش کارفرما</div>
                <p className="mt-1 text-xs leading-6 text-[#FBF7F4]/85">
                  {spotlightProject.challenge}
                </p>
              </div>
              <div>
                <div className="text-[11px] font-bold text-[#D5D7F8]">نتیجه و دستاورد</div>
                <p className="mt-1 text-xs font-semibold leading-6 text-[#FBF7F4]">
                  {spotlightProject.outcome}
                </p>
              </div>
            </div>

            {/* Palette Swatches + Specs */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold text-[#FBF7F4]/70">پالت رنگ:</span>
                <div className="flex items-center gap-1.5">
                  {spotlightProject.palette.map((hex) => (
                    <span
                      key={hex}
                      title={hex}
                      className="h-5 w-5 rounded-md border border-[#FBF7F4]/35"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </div>
              <span dir="ltr" className="font-mono-abyssal text-[11px] text-[#D5D7F8]/85">
                {spotlightProject.specs}
              </span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onSelectProject(spotlightProject)}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#FBF7F4] px-5 py-2.5 text-xs font-extrabold text-[#27286A] transition-colors hover:bg-[#D5D7F8]"
            >
              <span>مشاهده پرونده کامل پروژه</span>
              <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => handleAddProjectToCart(spotlightProject)}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#D5D7F8]/55 bg-[#D5D7F8]/15 px-4 py-2.5 text-xs font-bold text-[#FBF7F4] transition-colors hover:bg-[#D5D7F8] hover:text-[#27286A]"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>
                {justAddedId === spotlightProject.id
                  ? 'به سبد سفارش اضافه شد'
                  : 'افزودن به سبد سفارش'}
              </span>
            </button>

            <a
              href={buildOrderUrl({
                service: spotlightProject.orderServiceType,
                ref: spotlightProject.title,
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#FBF7F4]/35 px-4 py-2.5 text-xs font-bold text-[#FBF7F4] transition-colors hover:border-[#D5D7F8] hover:text-[#D5D7F8]"
            >
              <span>سفارش در تب جدید</span>
            </a>
          </div>
        </div>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#27286A]/15 bg-[#F3ECE7]/90 p-1.5"
          role="tablist"
          aria-label="فیلتر دسته‌بندی نمونه‌کارها"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={`min-h-[40px] shrink-0 cursor-pointer whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-bold transition-colors duration-200 sm:text-sm focus-visible:outline-2 focus-visible:outline-[#27286A] ${
                  isActive
                    ? 'bg-[#27286A] text-[#FBF7F4] shadow-sm'
                    : 'text-[#27286A]/75 hover:bg-[#D5D7F8]/55 hover:text-[#27286A]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full lg:w-80">
          <Search
            className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#27286A]/50"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="جستجو در نام پروژه، کارفرما یا صنعت..."
            className="studio-input min-h-[44px] w-full rounded-xl pl-4 pr-10 text-xs font-medium placeholder:text-[#27286A]/45 sm:text-sm"
            aria-label="جستجو در نمونه‌کارها"
          />
        </div>
      </div>

      {/* Portfolio Grid or Empty State */}
      {filteredItems.length === 0 ? (
        <div className="editorial-card mt-10 flex flex-col items-center justify-center rounded-2xl px-6 py-14 text-center">
          <p className="text-base font-extrabold text-[#27286A]">
            پروژه‌ای با این عبارت یا دسته‌بندی پیدا نشد.
          </p>
          <p className="mt-2 text-xs text-[#27286A]/70">
            فیلتر جستجو را پاک کنید یا دسته‌بندی دیگری را انتخاب نمایید.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory('all');
              setSearchQuery('');
            }}
            className="btn-ink mt-5 inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-xl px-5 text-xs font-bold"
          >
            نمایش همه نمونه‌کارها
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, idx) => {
            const isWideBento = activeCategory === 'all' && !searchQuery && (idx === 0 || idx === 3);
            return (
              <article
                key={item.id}
                className={`editorial-card group relative overflow-hidden rounded-2xl transition-all duration-200 hover:-translate-y-0.5 hover:border-[#27286A]/40 hover:shadow-[0_14px_30px_-14px_rgba(39,40,106,0.26)] ${
                  isWideBento ? 'sm:col-span-2 lg:col-span-2' : 'col-span-1'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(item)}
                  className="flex h-full w-full cursor-pointer flex-col text-right focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#27286A]"
                >
                  <div
                    className={`relative w-full overflow-hidden border-b border-[#27286A]/12 ${
                      isWideBento ? 'aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    <PortfolioArtwork item={item} interactiveHover />

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#27286A]/65 via-transparent to-transparent opacity-30 transition-opacity duration-200 group-hover:opacity-65"
                    />

                    {/* Subtle Edman Graphic corner seal on hover */}
                    <div className="pointer-events-none absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg border border-[#FBF7F4]/30 bg-[#27286A]/85 p-1 opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                      <img
                        src="/assets/aistudio/logo_edman_dd12eab9.png"
                        alt=""
                        aria-hidden="true"
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <div className="pointer-events-none absolute bottom-3 left-3 flex h-9 w-9 items-center justify-center rounded-xl border border-[#FBF7F4]/35 bg-[#27286A]/85 text-[#FBF7F4] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#27286A]/65">
                        <span className="font-bold text-[#27286A]">{item.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.client}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{item.year}</span>
                      </div>

                      <h3 className="mt-2 text-base font-extrabold text-[#27286A] sm:text-lg">
                        {item.title}
                      </h3>

                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#27286A]/75">
                        {item.summary}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#27286A]/10 pt-3 text-xs">
                      <span className="truncate font-semibold text-[#27286A]/80">
                        {item.outcome}
                      </span>
                      <div className="flex shrink-0 items-center gap-1">
                        {item.palette.slice(0, 3).map((hex) => (
                          <span
                            key={hex}
                            className="h-3 w-3 rounded-full border border-[#27286A]/25"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      )}

      {/* Trusted Client Brands Strip */}
      <div className="mt-16 border-t border-[#27286A]/15 pt-14">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold text-[#27286A]/65">همکاری‌های مستمر</p>
            <h3 className="mt-1 text-xl font-extrabold text-[#27286A] sm:text-2xl">
              برندهایی که به ادمان گرافیک اعتماد کرده‌اند
            </h3>
          </div>
          <a
            href={buildOrderUrl({ service: 'طراحی لوگو' })}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#27286A] underline underline-offset-4 hover:opacity-75"
          >
            <span>برند بعدی شما باشید</span>
            <ArrowUpLeft className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {CLIENT_BRANDS.map((brand) => (
            <div
              key={brand.code}
              className="editorial-card flex flex-col justify-between rounded-2xl p-4"
            >
              <span className="font-mono-abyssal text-xs font-extrabold tracking-widest text-[#27286A]/45">
                {brand.code}
              </span>
              <div className="mt-3">
                <div className="text-sm font-extrabold text-[#27286A]">{brand.name}</div>
                <div className="mt-0.5 text-[11px] text-[#27286A]/65">{brand.field}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Technical Delivery Standards */}
      <div className="mt-16 border-t border-[#27286A]/15 pt-14">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#27286A] text-[#D5D7F8]">
            <Layers className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-[#27286A] sm:text-2xl">
              استانداردهای فنی تحویل فایل و چاپ
            </h3>
            <p className="text-xs text-[#27286A]/70 sm:text-sm">
              تضمین اجرا در چاپخانه و شبکه‌های اجتماعی بدون افت کیفیت یا نیاز به اصلاح مجدد
            </p>
          </div>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DELIVERY_STANDARDS.map((std) => (
            <div key={std.title} className="editorial-card rounded-2xl p-5">
              <div className="flex items-center gap-2 text-[#27286A]">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <h4 className="text-sm font-extrabold">{std.title}</h4>
              </div>
              <p className="mt-2.5 text-xs leading-6 text-[#27286A]/75">{std.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Enriched Royal Indigo (#27286A) Case Study Lightbox Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#181948]/85 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => onSelectProject(null)}
        >
          <div
            className="ink-panel relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl shadow-2xl lg:grid lg:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => onSelectProject(null)}
              className="absolute left-3.5 top-3.5 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#FBF7F4]/25 bg-[#27286A]/85 text-[#FBF7F4] backdrop-blur-md transition-colors duration-150 hover:border-[#D5D7F8] hover:text-[#D5D7F8] focus-visible:outline-2 focus-visible:outline-[#D5D7F8]"
              aria-label="بستن پیش‌نمایش پروژه"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Artwork Panel */}
            <div className="relative bg-[#1B1C4E] lg:col-span-6">
              <div className="aspect-[4/3] h-full w-full">
                <PortfolioArtwork item={selectedProject} />
              </div>

              {filteredItems.length > 1 && (
                <div className="absolute bottom-3.5 right-3.5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => navigateLightbox('prev')}
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#FBF7F4]/25 bg-[#27286A]/85 text-[#FBF7F4] backdrop-blur-md transition-colors hover:border-[#D5D7F8] hover:text-[#D5D7F8]"
                    aria-label="پروژه قبلی"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateLightbox('next')}
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#FBF7F4]/25 bg-[#27286A]/85 text-[#FBF7F4] backdrop-blur-md transition-colors hover:border-[#D5D7F8] hover:text-[#D5D7F8]"
                    aria-label="پروژه بعدی"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                </div>
              )}
            </div>

            {/* Case Study Details Panel */}
            <div className="flex flex-col justify-between overflow-y-auto p-6 sm:p-7 lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#FBF7F4]/75">
                  <span className="font-bold text-[#D5D7F8]">
                    {selectedProject.categoryLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedProject.client}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedProject.industry}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{selectedProject.year}</span>
                </div>

                <h3
                  id="lightbox-title"
                  className="mt-3 text-xl font-black text-[#FBF7F4] sm:text-2xl"
                >
                  {selectedProject.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#FBF7F4]/85">
                  {selectedProject.description}
                </p>

                {/* Challenge & Solution */}
                <div className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-[#FBF7F4]/15 bg-[#FBF7F4]/[0.05] p-4 sm:grid-cols-2">
                  <div>
                    <div className="text-[11px] font-bold text-[#D5D7F8]">چالش پروژه</div>
                    <p className="mt-1 text-xs leading-6 text-[#FBF7F4]/85">
                      {selectedProject.challenge}
                    </p>
                  </div>
                  <div>
                    <div className="text-[11px] font-bold text-[#D5D7F8]">راهکار طراحی</div>
                    <p className="mt-1 text-xs leading-6 text-[#FBF7F4]/85">
                      {selectedProject.solution}
                    </p>
                  </div>
                </div>

                {/* Outcome Highlight */}
                <div className="mt-3 rounded-xl border border-[#D5D7F8]/30 bg-[#D5D7F8]/10 px-4 py-3">
                  <span className="text-[11px] font-bold text-[#D5D7F8]">نتیجه کسب‌شده: </span>
                  <span className="text-xs font-bold text-[#FBF7F4]">
                    {selectedProject.outcome}
                  </span>
                </div>

                {/* Palette & Technical Specs */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="text-[#FBF7F4]/70">پالت رنگی:</span>
                    <div className="flex items-center gap-1.5">
                      {selectedProject.palette.map((hex) => (
                        <span
                          key={hex}
                          title={hex}
                          className="h-5 w-5 rounded-md border border-[#FBF7F4]/30"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </div>
                  <span dir="ltr" className="font-mono-abyssal text-[11px] text-[#D5D7F8]/85">
                    {selectedProject.specs}
                  </span>
                </div>

                <div className="mt-5 border-t border-[#FBF7F4]/15 pt-4">
                  <h4 className="text-xs font-bold text-[#D5D7F8]">
                    اقلام تحویل‌شده در این پروژه
                  </h4>
                  <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {selectedProject.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs text-[#FBF7F4]/90"
                      >
                        <Check
                          className="h-3.5 w-3.5 shrink-0 text-[#D5D7F8]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5 border-t border-[#FBF7F4]/15 pt-5">
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => handleAddProjectToCart(selectedProject)}
                    className="inline-flex min-h-[46px] flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#FBF7F4] px-5 py-3 text-sm font-extrabold text-[#27286A] transition-colors duration-200 hover:bg-[#D5D7F8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D5D7F8]"
                  >
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {justAddedId === selectedProject.id
                        ? 'به سبد اضافه شد!'
                        : 'افزودن به سبد سفارش'}
                    </span>
                  </button>

                  <a
                    href={buildOrderUrl({
                      service: selectedProject.orderServiceType,
                      ref: selectedProject.title,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#FBF7F4]/35 px-4 py-3 text-xs font-bold text-[#FBF7F4] transition-colors duration-200 hover:border-[#D5D7F8] hover:text-[#D5D7F8]"
                  >
                    <span>ثبت مستقیم در تب جدید</span>
                    <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
                <div className="flex items-center justify-center gap-2 pt-1 text-xs text-[#FBF7F4]/70">
                  <img
                    src="/assets/aistudio/logo_edman_dd12eab9.png"
                    alt=""
                    aria-hidden="true"
                    className="h-6 w-6 object-contain"
                  />
                  <span>
                    امکان ویرایش مشخصات و تعداد پس از افزودن به سبد سفارش وجود دارد.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
