import type { MouseEvent } from 'react';
import { ExternalLink } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/studioData';
import type { PageTabId } from '../App';

interface FooterProps {
  activeTab: PageTabId;
  onSelectTab: (tabId: PageTabId) => void;
}

const FOOTER_TABS: { id: PageTabId; label: string }[] = [
  { id: 'home', label: 'صفحه اصلی' },
  { id: 'portfolio', label: 'نمونه‌کارها' },
  { id: 'services', label: 'خدمات و تعرفه' },
  { id: 'order', label: 'ثبت سفارش' },
  { id: 'contact', label: 'درباره و ارتباط' },
];

export function Footer({ activeTab, onSelectTab }: FooterProps) {
  const handleHomeClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onSelectTab('home');
  };

  return (
    <footer className="border-t border-[#27286A]/20 bg-[#27286A] py-10 text-[#FBF7F4]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 text-center sm:flex-row sm:px-8 sm:text-right">
        <a
          href="#home"
          onClick={handleHomeClick}
          className="flex items-center gap-4 transition-opacity hover:opacity-85"
        >
          <img
            src="/assets/aistudio/logo_edman_dd12eab9.png"
            alt="لوگو ادمان گرافیک"
            className="h-14 w-14 shrink-0 object-contain"
          />
          <div>
            <p className="font-heading text-lg font-bold text-[#FBF7F4]">
              {STUDIO_CONTACT.brandName}
            </p>
            <p className="mt-0.5 text-xs text-[#FBF7F4]/70">
              طراحی هویت بصری، گرافیک شبکه‌های اجتماعی و بسته‌بندی · {STUDIO_CONTACT.city}
            </p>
          </div>
        </a>

        <nav
          className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-[#FBF7F4]/80"
          aria-label="لینک‌های فوتر"
        >
          {FOOTER_TABS.map((tab) => {
            const isCurrent = activeTab === tab.id;
            const openInNewTab = tab.id !== 'home' && !isCurrent;
            return (
              <a
                key={tab.id}
                href={`#${tab.id}`}
                target={openInNewTab ? '_blank' : undefined}
                rel={openInNewTab ? 'noopener noreferrer' : undefined}
                onClick={tab.id === 'home' ? handleHomeClick : undefined}
                className={`inline-flex items-center gap-1 whitespace-nowrap transition-colors hover:text-[#D5D7F8] ${
                  isCurrent ? 'text-[#D5D7F8] underline underline-offset-4' : ''
                }`}
              >
                <span>{tab.label}</span>
                {openInNewTab && <ExternalLink className="h-3 w-3 opacity-60" />}
              </a>
            );
          })}
        </nav>

        <p className="text-xs text-[#FBF7F4]/70">
          © ۱۴۰۵ {STUDIO_CONTACT.brandName}. تمامی حقوق محفوظ است.
        </p>
      </div>
    </footer>
  );
}
