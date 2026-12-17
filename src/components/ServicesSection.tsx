import { useState } from 'react';
import { ArrowUpLeft, Check, ChevronDown, HelpCircle, ShoppingBag } from 'lucide-react';
import { buildOrderUrl } from '../App';
import {
  HERO_METRICS,
  SERVICE_PACKAGES,
  SERVICES,
  STUDIO_FAQS,
  TESTIMONIALS,
  WORKFLOW_STEPS,
  type ServiceItem,
  type ServicePackage,
} from '../data/studioData';
import { useOrderCart } from '../data/orderCart';

function ServiceIcon({ iconKey }: { iconKey: ServiceItem['iconKey'] }) {
  switch (iconKey) {
    case 'logo':
      return (
        <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M14 3.5L23.5 14L14 24.5L4.5 14L14 3.5Z"
            fill="#D5D7F8"
            fillOpacity="0.55"
            stroke="#27286A"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <circle cx="14" cy="14" r="3" fill="#FBF7F4" stroke="#27286A" strokeWidth="1.8" />
          <path d="M14 3.5V11" stroke="#27286A" strokeWidth="1.5" />
        </svg>
      );
    case 'social':
      return (
        <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <rect
            x="4"
            y="4"
            width="9"
            height="9"
            rx="2.5"
            fill="#D5D7F8"
            fillOpacity="0.65"
            stroke="#27286A"
            strokeWidth="1.8"
          />
          <rect
            x="15"
            y="4"
            width="9"
            height="13"
            rx="2.5"
            stroke="#27286A"
            strokeWidth="1.8"
          />
          <rect
            x="4"
            y="15"
            width="9"
            height="9"
            rx="2.5"
            stroke="#27286A"
            strokeWidth="1.8"
          />
          <rect x="15" y="19" width="9" height="5" rx="2" fill="#27286A" />
        </svg>
      );
    case 'print':
      return (
        <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M14 4L23.5 9.2V18.8L14 24L4.5 18.8V9.2L14 4Z"
            fill="#D5D7F8"
            fillOpacity="0.5"
            stroke="#27286A"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M4.5 9.2L14 14.5L23.5 9.2"
            stroke="#27286A"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M14 14.5V24" stroke="#27286A" strokeWidth="1.7" />
        </svg>
      );
    case 'motion':
      return (
        <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <rect
            x="3.5"
            y="5.5"
            width="21"
            height="17"
            rx="3.5"
            fill="#D5D7F8"
            fillOpacity="0.5"
            stroke="#27286A"
            strokeWidth="1.9"
          />
          <path d="M12 10.7L17.8 14L12 17.3V10.7Z" fill="#27286A" />
          <path d="M7.5 22.5V19.5" stroke="#27286A" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
  }
}

export function ServicesSection() {
  const [openFaqId, setOpenFaqId] = useState<string>(STUDIO_FAQS[0].id);
  const [addedKey, setAddedKey] = useState<string | null>(null);
  const { addItem } = useOrderCart();

  const packagePriceMap: Record<string, number> = {
    'pkg-startup': 6.5,
    'pkg-brand-pro': 14,
    'pkg-social-growth': 8.5,
  };

  const handleAddServiceToCart = (service: ServiceItem) => {
    addItem({
      title: service.title,
      serviceType: service.orderServiceType,
      notes: service.deliverableSummary,
    });
    setAddedKey(service.id);
    window.dispatchEvent(new CustomEvent('edman-open-cart'));
    window.setTimeout(() => {
      setAddedKey((curr) => (curr === service.id ? null : curr));
    }, 2000);
  };

  const handleAddPackageToCart = (pkg: ServicePackage) => {
    addItem({
      title: pkg.name,
      serviceType: pkg.serviceType,
      unitPriceMillion: packagePriceMap[pkg.id],
      notes: `${pkg.subtitle} (${pkg.turnaround})`,
    });
    setAddedKey(pkg.id);
    window.dispatchEvent(new CustomEvent('edman-open-cart'));
    window.setTimeout(() => {
      setAddedKey((curr) => (curr === pkg.id ? null : curr));
    }, 2000);
  };

  return (
    <section id="services" className="py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Title */}
        <div className="max-w-3xl">
          <p className="text-sm font-bold text-[#27286A]/65">تخصص‌ها، تعرفه‌ها و فرآیند همکاری</p>
          <h2 className="mt-2 text-2xl font-black tracking-tight text-[#27286A] sm:text-4xl">
            خدمات و پکیج‌های تخصصی ادمان گرافیک
          </h2>
          <p className="mt-3 text-sm leading-7 text-[#27286A]/75 sm:text-base">
            هر خدمت و پکیج با بریف اختصاصی، زمان‌بندی شفاف، مراحل اصلاح مشخص و تحویل کامل فایل‌های
            استاندارد چاپ و دیجیتال در اختیار شما قرار می‌گیرد.
          </p>
        </div>

        {/* Studio Metrics Strip */}
        <div className="mt-8 grid grid-cols-2 gap-5 rounded-2xl bg-[#27286A] p-6 text-[#FBF7F4] shadow-lg lg:grid-cols-4">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <div className="text-2xl font-black tracking-tight text-[#D5D7F8] tabular-nums sm:text-3xl">
                {metric.value}
              </div>
              <p className="text-xs leading-relaxed text-[#FBF7F4]/80 sm:text-sm">
                {metric.label}
              </p>
            </div>
          ))}
        </div>

        {/* 4-Card Services Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="editorial-card group flex flex-col justify-between rounded-2xl p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#27286A]/40"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#27286A]/18 bg-[#FBF7F4]">
                    <ServiceIcon iconKey={service.iconKey} />
                  </div>
                  <span className="font-mono-abyssal text-xs font-bold text-[#27286A]/55 tabular-nums">
                    {service.index}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-extrabold text-[#27286A]">{service.title}</h3>

                <p className="mt-2.5 text-sm leading-7 text-[#27286A]/75">{service.description}</p>
              </div>

              <div className="mt-6 space-y-1.5 border-t border-[#27286A]/12 pt-4">
                <p className="text-xs font-bold text-[#27286A]">{service.turnaround}</p>
                <p className="text-xs text-[#27286A]/75">{service.revisions}</p>
                <p dir="ltr" className="font-mono-abyssal pt-1 text-right text-[11px] text-[#27286A]/60">
                  {service.formats}
                </p>

                <div className="mt-4 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => handleAddServiceToCart(service)}
                    className="btn-ink inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-bold"
                  >
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {addedKey === service.id ? 'به سبد سفارش اضافه شد' : 'افزودن به سبد سفارش'}
                    </span>
                  </button>

                  <a
                    href={buildOrderUrl({
                      service: service.orderServiceType,
                      ref: service.title,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] w-full items-center justify-between whitespace-nowrap rounded-xl border border-[#27286A]/20 bg-[#FBF7F4] px-3.5 py-1.5 text-[11px] font-bold text-[#27286A] transition-colors duration-200 hover:border-[#27286A] hover:bg-[#D5D7F8]/55 focus-visible:outline-2 focus-visible:outline-[#27286A]"
                  >
                    <span>فرم اختصاصی در تب جدید</span>
                    <ArrowUpLeft
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 3 Tiered Transparent Studio Packages */}
        <div className="mt-16 border-t border-[#27286A]/15 pt-14">
          <div className="max-w-2xl">
            <p className="text-xs font-bold text-[#27286A]/65">تعرفه‌های شفاف و پکیج‌های محبوب</p>
            <h3 className="mt-1.5 text-xl font-black text-[#27286A] sm:text-3xl">
              پکیج‌های آماده همکاری استودیو
            </h3>
            <p className="mt-2 text-sm leading-7 text-[#27286A]/75">
              با انتخاب هر پکیج، فرم ثبت سفارش با بودجه و نوع خدمت متناظر در یک تب جدید برای شما باز
              می‌شود.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {SERVICE_PACKAGES.map((pkg) => {
              const isRec = Boolean(pkg.recommended);
              return (
                <div
                  key={pkg.id}
                  className={`flex flex-col justify-between rounded-3xl p-6 sm:p-7 ${
                    isRec
                      ? 'ink-panel shadow-[0_24px_48px_-24px_rgba(39,40,106,0.45)]'
                      : 'editorial-card'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h4
                        className={`text-lg font-black ${
                          isRec ? 'text-[#FBF7F4]' : 'text-[#27286A]'
                        }`}
                      >
                        {pkg.name}
                      </h4>
                      {isRec && (
                        <span className="text-xs font-extrabold text-[#D5D7F8]">پیشنهاد ویژه</span>
                      )}
                    </div>

                    <p
                      className={`mt-1.5 text-xs leading-6 ${
                        isRec ? 'text-[#FBF7F4]/75' : 'text-[#27286A]/70'
                      }`}
                    >
                      {pkg.subtitle}
                    </p>

                    <div
                      className={`mt-5 border-y py-4 ${
                        isRec ? 'border-[#FBF7F4]/15' : 'border-[#27286A]/12'
                      }`}
                    >
                      <div
                        className={`text-2xl font-black tabular-nums ${
                          isRec ? 'text-[#D5D7F8]' : 'text-[#27286A]'
                        }`}
                      >
                        {pkg.priceLabel}
                      </div>
                      <div
                        className={`mt-1 flex items-center gap-2 text-xs ${
                          isRec ? 'text-[#FBF7F4]/75' : 'text-[#27286A]/70'
                        }`}
                      >
                        <span>تحویل: {pkg.turnaround}</span>
                        <span aria-hidden="true">·</span>
                        <span>{pkg.revisions}</span>
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2.5">
                      {pkg.features.map((feat) => (
                        <li
                          key={feat}
                          className={`flex items-start gap-2.5 text-xs leading-6 ${
                            isRec ? 'text-[#FBF7F4]/90' : 'text-[#27286A]/85'
                          }`}
                        >
                          <Check
                            className={`mt-1 h-4 w-4 shrink-0 ${
                              isRec ? 'text-[#D5D7F8]' : 'text-[#27286A]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => handleAddPackageToCart(pkg)}
                      className={`inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl px-5 py-3 text-xs font-extrabold transition-colors duration-200 ${
                        isRec
                          ? 'bg-[#FBF7F4] text-[#27286A] hover:bg-[#D5D7F8]'
                          : 'btn-ink'
                      }`}
                    >
                      <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {addedKey === pkg.id ? 'به سبد سفارش اضافه شد!' : 'افزودن پکیج به سبد سفارش'}
                      </span>
                    </button>

                    <a
                      href={buildOrderUrl({
                        service: pkg.serviceType,
                        budget: pkg.budgetMatch,
                        ref: pkg.name,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border px-4 text-[11px] font-bold transition-colors ${
                        isRec
                          ? 'border-[#FBF7F4]/30 text-[#FBF7F4] hover:border-[#D5D7F8] hover:text-[#D5D7F8]'
                          : 'border-[#27286A]/20 text-[#27286A] hover:bg-[#D5D7F8]/45'
                      }`}
                    >
                      <span>ثبت مستقیم در تب جدید</span>
                      <ArrowUpLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Clean 4-Step Workflow Strip with Official Logo Seal */}
        <div className="mt-16 border-t border-[#27286A]/15 pt-14">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#27286A] p-2 shadow-sm">
                <img
                  src="/assets/aistudio/logo_edman_dd12eab9.png"
                  alt="لوگو ادمان گرافیک"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-[#27286A] sm:text-2xl">
                  روند اجرای پروژه از ایده تا تحویل
                </h3>
                <p className="mt-1 text-sm text-[#27286A]/70">
                  چهار مرحله شفاف برای اطمینان از کیفیت خروجی و تحویل به‌موقع
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((step) => (
              <div key={step.number} className="space-y-2 border-t-2 border-[#27286A]/25 pt-5">
                <div className="text-xs font-extrabold text-[#27286A]/60 tabular-nums">
                  مرحله {step.number}
                </div>
                <h4 className="text-base font-extrabold text-[#27286A]">{step.title}</h4>
                <p className="text-sm leading-7 text-[#27286A]/75">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Attributable Client Proof in Royal Indigo (#27286A) */}
        <div className="mt-16 border-t border-[#27286A]/15 pt-14">
          <h3 className="text-xl font-extrabold text-[#27286A] sm:text-2xl">
            تجربه کارفرمایان از همکاری با ادمان گرافیک
          </h3>

          <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure
                key={t.id}
                className="ink-panel flex flex-col justify-between rounded-2xl p-6 shadow-[0_14px_30px_-16px_rgba(39,40,106,0.35)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-bold text-[#D5D7F8]">{t.outcome}</p>
                    <img
                      src="/assets/aistudio/logo_edman_dd12eab9.png"
                      alt=""
                      aria-hidden="true"
                      className="h-6 w-6 shrink-0 object-contain opacity-80"
                    />
                  </div>
                  <blockquote className="mt-3 text-sm leading-7 text-[#FBF7F4]/90">
                    «{t.quote}»
                  </blockquote>
                </div>

                <figcaption className="mt-5 border-t border-[#FBF7F4]/15 pt-4 text-xs text-[#FBF7F4]/75">
                  <span className="font-bold text-[#FBF7F4]">{t.author}</span>
                  <span className="mx-1.5" aria-hidden="true">
                    ·
                  </span>
                  <span>
                    {t.role}، {t.company}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Interactive Employer FAQ Accordion */}
        <div className="mt-16 border-t border-[#27286A]/15 pt-14">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#27286A] text-[#D5D7F8]">
              <HelpCircle className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-[#27286A] sm:text-2xl">
                پرسش‌های متداول کارفرمایان
              </h3>
              <p className="text-xs text-[#27286A]/70 sm:text-sm">
                پاسخ به رایج‌ترین سوالات درباره تعرفه، مالکیت فایل‌ها و روند بازبینی
              </p>
            </div>
          </div>

          <div className="mt-7 space-y-3">
            {STUDIO_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="editorial-card overflow-hidden rounded-2xl">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-right transition-colors hover:bg-[#D5D7F8]/25"
                  >
                    <span className="text-sm font-extrabold text-[#27286A] sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#27286A] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#27286A]/10 px-5 py-4 text-xs leading-7 text-[#27286A]/80 sm:text-sm">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Cross-Tab CTA Banner */}
        <div className="ink-panel mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3 className="text-lg font-black text-[#FBF7F4] sm:text-2xl">
              آماده شروع پروژه اختصاصی برند خود هستید؟
            </h3>
            <p className="mt-1.5 text-xs leading-6 text-[#FBF7F4]/80 sm:text-sm">
              بریف آنلاین را در کمتر از ۲ دقیقه ثبت کنید تا پیش‌فاکتور و زمان‌بندی دقیق ارسال شود.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="#order"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl bg-[#FBF7F4] px-5 py-2.5 text-xs font-extrabold text-[#27286A] transition-colors hover:bg-[#D5D7F8]"
            >
              <span>ثبت سفارش در تب جدید</span>
              <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#portfolio"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl border border-[#FBF7F4]/35 px-4 py-2.5 text-xs font-bold text-[#FBF7F4] transition-colors hover:border-[#D5D7F8] hover:text-[#D5D7F8]"
            >
              <span>مشاهده نمونه‌کارها</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
