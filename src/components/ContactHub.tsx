import { useState } from 'react';
import { ArrowUpLeft, Check, Clock, Copy, Mail, MapPin, Wrench, X } from 'lucide-react';
import {
  SOCIAL_CHANNELS,
  STUDIO_CONTACT,
  STUDIO_TOOLS,
  type SocialChannel,
} from '../data/studioData';

function ChannelIcon({ id }: { id: SocialChannel['id'] }) {
  if (id === 'instagram') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="5"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" />
      </svg>
    );
  }
  if (id === 'whatsapp') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3.2C7.14 3.2 3.2 7.14 3.2 12C3.2 13.73 3.7 15.35 4.57 16.71L3.4 20.8L7.61 19.66C8.92 20.43 10.41 20.8 12 20.8C16.86 20.8 20.8 16.86 20.8 12C20.8 7.14 16.86 3.2 12 3.2Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M9.4 9.1C9.2 8.7 9.0 8.7 8.8 8.7H8.3C8.1 8.7 7.8 8.8 7.6 9.1C7.4 9.4 6.8 10 6.8 11.2C6.8 12.4 7.7 13.6 7.8 13.8C7.9 14 9.5 16.5 12 17.4C14.1 18.2 14.5 18 15 17.9C15.5 17.8 16.5 17.2 16.7 16.6C16.9 16 16.9 15.5 16.8 15.4C16.7 15.3 16.5 15.2 16.2 15.1C15.9 14.9 14.7 14.3 14.5 14.2C14.3 14.1 14.1 14.1 13.9 14.4C13.7 14.7 13.3 15.2 13.1 15.4C12.9 15.6 12.8 15.6 12.5 15.5C12.2 15.3 11.3 15 10.2 14C9.4 13.3 8.8 12.4 8.7 12.1C8.6 11.8 8.7 11.7 8.8 11.5C9 11.4 9.2 11.1 9.3 10.9C9.4 10.7 9.5 10.6 9.6 10.4C9.7 10.2 9.6 10 9.6 9.9C9.5 9.8 9.5 9.3 9.4 9.1Z"
          fill="currentColor"
        />
      </svg>
    );
  }
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20.5 4.8L3.4 11.4C2.6 11.7 2.6 12.8 3.4 13.1L7.8 14.5L17.4 8.4L10.3 15.4L10.1 19.3C10.1 19.9 10.8 20.2 11.3 19.8L13.7 17.5L17.4 20.2C18 20.6 18.8 20.3 19 19.6L21.6 5.9C21.8 5.1 21.1 4.5 20.5 4.8Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ContactHub({ showSection = true }: { showSection?: boolean }) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [widgetOpen, setWidgetOpen] = useState(false);

  const handleCopy = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedId(key);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === key ? null : prev));
    }, 2000);
  };

  return (
    <>
      {showSection && (
        <section id="contact" className="py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            {/* Studio Story & Philosophy Card */}
            <div className="ink-panel overflow-hidden rounded-3xl p-6 shadow-[0_24px_48px_-24px_rgba(39,40,106,0.4)] sm:p-9">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#FBF7F4]/25 bg-[#FBF7F4]/10 p-2">
                      <img
                        src="/assets/aistudio/logo_edman_dd12eab9.png"
                        alt="لوگو ادمان گرافیک"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#D5D7F8]">
                        درباره استودیو {STUDIO_CONTACT.brandName}
                      </p>
                      <h2 className="mt-1 text-2xl font-black text-[#FBF7F4] sm:text-3xl">
                        ترکیب اصالت تایپوگرافی با برندینگ مدرن
                      </h2>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-8 text-[#FBF7F4]/85 sm:text-base">
                    ادمان گرافیک یک استودیو تخصصی طراحی هویت بصری، بسته‌بندی و گرافیک تبلیغاتی در
                    تهران است. ما باور داریم طراحی خوب فقط زیبا نیست؛ بلکه باید در بازار واقعی
                    دیده شود، اعتماد مخاطب را جلب کند و در چاپخانه و فضای دیجیتال بدون نقص اجرا
                    شود.
                  </p>
                </div>

                {/* Working Hours & Location Box */}
                <div className="shrink-0 space-y-3 rounded-2xl border border-[#FBF7F4]/18 bg-[#FBF7F4]/[0.06] p-5 text-xs text-[#FBF7F4] lg:w-80">
                  <div className="flex items-center gap-2 font-extrabold text-[#D5D7F8]">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    <span>ساعات پاسخ‌گویی و مشاوره</span>
                  </div>
                  <div className="space-y-1.5 text-[#FBF7F4]/85">
                    <p>شنبه تا چهارشنبه: ۹:۰۰ تا ۲۱:۰۰</p>
                    <p>پنج‌شنبه‌ها: ۱۰:۰۰ تا ۱۶:۰۰</p>
                    <p className="font-semibold text-[#D5D7F8]">
                      مشاوره اولیه تلفنی/واتس‌اپ: ۱۵ دقیقه رایگان
                    </p>
                  </div>
                  <div className="flex items-center gap-2 border-t border-[#FBF7F4]/15 pt-3 text-[#FBF7F4]/80">
                    <MapPin className="h-4 w-4 text-[#D5D7F8]" aria-hidden="true" />
                    <span>{STUDIO_CONTACT.city} · پذیرش پروژه از سراسر ایران و خارج</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Contact Channels Header */}
            <div className="mt-14 max-w-2xl">
              <p className="text-sm font-bold text-[#27286A]/65">پاسخ‌گویی مستقیم و سریع</p>
              <h3 className="mt-2 text-2xl font-black tracking-tight text-[#27286A] sm:text-3xl">
                راه‌های ارتباطی سریع با استودیو
              </h3>
              <p className="mt-2.5 text-sm leading-7 text-[#27286A]/75">
                برای مشاوره فوری، ارسال فایل بریف یا هماهنگی جلسه طراحی می‌توانید مستقیماً از طریق
                اینستاگرام، واتس‌اپ، تلگرام یا ایمیل در ارتباط باشید.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              {SOCIAL_CHANNELS.map((channel) => {
                const isCopied = copiedId === `card-${channel.id}`;
                return (
                  <div
                    key={channel.id}
                    className="editorial-card flex flex-col justify-between rounded-2xl p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#27286A]/40"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#27286A]/20 bg-[#27286A] text-[#D5D7F8]">
                          <ChannelIcon id={channel.id} />
                        </div>

                        <div className="relative">
                          {isCopied && (
                            <span
                              role="status"
                              className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#27286A] px-2.5 py-1 text-[11px] font-bold text-[#FBF7F4] shadow-lg"
                            >
                              کپی شد!
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => handleCopy(channel.copyValue, `card-${channel.id}`)}
                            className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl border-[1.5px] border-[#27286A]/20 bg-[#FBF7F4] px-3 py-1.5 text-xs font-bold text-[#27286A] transition-colors duration-150 hover:border-[#27286A] hover:bg-[#D5D7F8]/55 focus-visible:outline-2 focus-visible:outline-[#27286A]"
                          >
                            {isCopied ? (
                              <>
                                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>کپی شد!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>{channel.copyLabel}</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      <h4 className="mt-5 text-lg font-extrabold text-[#27286A]">{channel.name}</h4>
                      <p
                        dir="ltr"
                        className="font-mono-abyssal mt-1 text-right text-sm font-bold text-[#27286A] tabular-nums"
                      >
                        {channel.handle}
                      </p>
                      <p className="mt-2.5 text-xs leading-6 text-[#27286A]/75">
                        {channel.description}
                      </p>
                    </div>

                    <a
                      href={channel.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex min-h-[44px] w-full items-center justify-between whitespace-nowrap rounded-xl border-[1.5px] border-[#27286A] bg-[#27286A] px-4 py-2.5 text-xs font-bold text-[#FBF7F4] transition-colors duration-200 hover:bg-[#1D1E54] focus-visible:outline-2 focus-visible:outline-[#27286A]"
                    >
                      <span>{channel.actionLabel}</span>
                      <ArrowUpLeft className="h-4 w-4 text-[#D5D7F8]" aria-hidden="true" />
                    </a>
                  </div>
                );
              })}

              {/* Official Studio Email Card */}
              <div className="editorial-card flex flex-col justify-between rounded-2xl p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#27286A]/40">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#27286A]/20 bg-[#27286A] text-[#D5D7F8]">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="relative">
                      {copiedId === 'card-email' && (
                        <span
                          role="status"
                          className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#27286A] px-2.5 py-1 text-[11px] font-bold text-[#FBF7F4] shadow-lg"
                        >
                          کپی شد!
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => handleCopy(STUDIO_CONTACT.email, 'card-email')}
                        className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl border-[1.5px] border-[#27286A]/20 bg-[#FBF7F4] px-3 py-1.5 text-xs font-bold text-[#27286A] transition-colors duration-150 hover:border-[#27286A] hover:bg-[#D5D7F8]/55 focus-visible:outline-2 focus-visible:outline-[#27286A]"
                      >
                        {copiedId === 'card-email' ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>کپی شد!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>کپی ایمیل</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <h4 className="mt-5 text-lg font-extrabold text-[#27286A]">ایمیل رسمی استودیو</h4>
                  <p
                    dir="ltr"
                    className="font-mono-abyssal mt-1 text-right text-sm font-bold text-[#27286A]"
                  >
                    {STUDIO_CONTACT.email}
                  </p>
                  <p className="mt-2.5 text-xs leading-6 text-[#27286A]/75">
                    مناسب ارسال بریف‌های سازمانی، قراردادهای شرکتی و فایل‌های حجیم پروژه
                  </p>
                </div>

                <a
                  href={`mailto:${STUDIO_CONTACT.email}`}
                  className="mt-6 inline-flex min-h-[44px] w-full items-center justify-between whitespace-nowrap rounded-xl border-[1.5px] border-[#27286A] bg-[#27286A] px-4 py-2.5 text-xs font-bold text-[#FBF7F4] transition-colors duration-200 hover:bg-[#1D1E54] focus-visible:outline-2 focus-visible:outline-[#27286A]"
                >
                  <span>ارسال ایمیل مستقیم</span>
                  <ArrowUpLeft className="h-4 w-4 text-[#D5D7F8]" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Studio Software & Craft Stack */}
            <div className="mt-16 border-t border-[#27286A]/15 pt-14">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#27286A] text-[#D5D7F8]">
                  <Wrench className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-[#27286A] sm:text-2xl">
                    ابزارها و مهارت‌های فنی استودیو
                  </h3>
                  <p className="text-xs text-[#27286A]/70 sm:text-sm">
                    اجرای پروژه‌ها با به‌روزترین استانداردهای بین‌المللی طراحی و چاپ
                  </p>
                </div>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {STUDIO_TOOLS.map((tool) => (
                  <div
                    key={tool.name}
                    className="editorial-card flex items-center justify-between gap-3 rounded-2xl p-4"
                  >
                    <div>
                      <div dir="ltr" className="font-mono-abyssal text-right text-sm font-extrabold text-[#27286A]">
                        {tool.name}
                      </div>
                      <div className="mt-1 text-xs text-[#27286A]/75">{tool.role}</div>
                    </div>
                    <img
                      src="/assets/aistudio/logo_edman_dd12eab9.png"
                      alt=""
                      aria-hidden="true"
                      className="h-6 w-6 shrink-0 object-contain opacity-45"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Cross-Tab Quick Navigation Banner */}
            <div className="mt-14 flex flex-col items-start justify-between gap-5 rounded-3xl border-[1.5px] border-[#27286A]/20 bg-[#F3ECE7] p-6 sm:flex-row sm:items-center sm:p-8">
              <div>
                <h3 className="text-lg font-black text-[#27286A] sm:text-2xl">
                  پروژه‌ای در ذهن دارید؟
                </h3>
                <p className="mt-1 text-xs leading-6 text-[#27286A]/75 sm:text-sm">
                  فرم بریف را تکمیل کنید یا ابتدا نمونه‌کارهای اجراشده را در تب جداگانه ببینید.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#order"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ink inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl px-5 py-2.5 text-xs font-extrabold"
                >
                  <span>ثبت سفارش در تب جدید</span>
                  <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#portfolio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-sand-outline inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-xs font-bold"
                >
                  <span>مشاهده نمونه‌کارها</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Sleek Floating Quick-Connect Widget with Official Edman Graphic Logo */}
      <div className="fixed bottom-5 left-5 z-40 flex flex-col items-start gap-2.5">
        {widgetOpen && (
          <div
            className="ink-panel w-72 rounded-2xl p-4 shadow-2xl"
            role="dialog"
            aria-label="ارتباط سریع با ادمان گرافیک"
          >
            <div className="flex items-center justify-between border-b border-[#FBF7F4]/15 pb-3">
              <div className="flex items-center gap-2.5">
                <img
                  src="/assets/aistudio/logo_edman_dd12eab9.png"
                  alt="لوگو ادمان گرافیک"
                  className="h-10 w-10 shrink-0 object-contain"
                />
                <div>
                  <p className="font-heading text-sm font-bold text-[#FBF7F4]">ارتباط سریع</p>
                  <p className="text-[11px] text-[#D5D7F8]/85">پاسخ‌گویی روزانه ۹ تا ۲۱</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setWidgetOpen(false)}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#FBF7F4]/75 transition-colors hover:bg-[#FBF7F4]/10 hover:text-[#FBF7F4]"
                aria-label="بستن ویجت ارتباط سریع"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3 space-y-2">
              {SOCIAL_CHANNELS.map((channel) => {
                const isCopied = copiedId === `widget-${channel.id}`;
                return (
                  <div
                    key={channel.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-[#FBF7F4]/15 bg-[#FBF7F4]/[0.06] p-2.5"
                  >
                    <a
                      href={channel.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-w-0 flex-1 items-center gap-2.5 text-right transition-colors hover:text-[#D5D7F8]"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#D5D7F8]/30 bg-[#D5D7F8]/15 text-[#D5D7F8]">
                        <ChannelIcon id={channel.id} />
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#FBF7F4]">{channel.name}</div>
                        <div
                          dir="ltr"
                          className="font-mono-abyssal truncate text-right text-[11px] text-[#FBF7F4]/75 tabular-nums"
                        >
                          {channel.handle}
                        </div>
                      </div>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopy(channel.copyValue, `widget-${channel.id}`)}
                      className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg border border-[#FBF7F4]/20 px-2 text-[11px] font-bold text-[#FBF7F4] transition-colors hover:border-[#D5D7F8] hover:text-[#D5D7F8]"
                      aria-label={`${channel.copyLabel} ${channel.name}`}
                    >
                      {isCopied ? (
                        <span className="text-[#D5D7F8]">کپی شد!</span>
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setWidgetOpen((prev) => !prev)}
          className="btn-ink inline-flex h-12 cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-full px-4 text-xs font-bold shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#27286A]"
          aria-expanded={widgetOpen}
          aria-label="باز کردن ارتباط سریع"
        >
          {widgetOpen ? (
            <X className="h-4 w-4 text-[#D5D7F8]" aria-hidden="true" />
          ) : (
            <img
              src="/assets/aistudio/logo_edman_dd12eab9.png"
              alt=""
              aria-hidden="true"
              className="h-6 w-6 object-contain"
            />
          )}
          <span className="hidden sm:inline">ارتباط سریع</span>
        </button>
      </div>
    </>
  );
}
