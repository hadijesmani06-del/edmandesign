import { useEffect, useState, type MouseEvent } from 'react';
import { ExternalLink, Menu, ShoppingBag, X } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/studioData';
import type { PageTabId } from '../App';
import { toPersianDigits, useOrderCart } from '../data/orderCart';
import { CartDrawer } from './CartDrawer';

interface HeaderProps {
  activeTab: PageTabId;
  onSelectTab: (tabId: PageTabId) => void;
}

const NAV_LINKS: { id: PageTabId; label: string }[] = [
  { id: 'home', label: 'صفحه اصلی' },
  { id: 'portfolio', label: 'نمونه‌کارها' },
  { id: 'services', label: 'خدمات و تعرفه' },
  { id: 'order', label: 'ثبت سفارش' },
  { id: 'contact', label: 'درباره و ارتباط' },
];

export function Header({ activeTab, onSelectTab }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const { totalCount } = useOrderCart();
  const isHome = activeTab === 'home';

  useEffect(() => {
    const onOpenCart = () => setCartOpen(true);
    window.addEventListener('edman-open-cart', onOpenCart);
    return () => window.removeEventListener('edman-open-cart', onOpenCart);
  }, []);

  const handleHomeClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setMobileMenuOpen(false);
    onSelectTab('home');
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-24 transition-colors duration-200 ${
          isHome
            ? 'pointer-events-none'
            : 'border-b border-[#27286A]/12 bg-[#FBF7F4]/92 text-[#27286A] backdrop-blur-md'
        }`}
        style={isHome ? { color: '#F3FFFF', mixBlendMode: 'difference' } : undefined}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-5 sm:gap-8 sm:px-8">
          {/* Zone 1: Prominent Enlarged Edman Graphic Logo + Brand Name */}
          <a
            href="#home"
            onClick={handleHomeClick}
            className="pointer-events-auto flex shrink-0 items-center gap-3.5 whitespace-nowrap text-xl font-bold tracking-tight text-inherit sm:text-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
            aria-label={STUDIO_CONTACT.brandName}
          >
            <img
              src="/assets/aistudio/logo_edman_dd12eab9.png"
              alt="لوگو ادمان گرافیک"
              className="h-14 w-14 shrink-0 object-contain sm:h-16 sm:w-16"
            />
            <span className="font-heading">{STUDIO_CONTACT.brandName}</span>
          </a>

          {/* Zone 2: Clean single-line links opening dedicated browser tabs */}
          <nav
            className="pointer-events-auto hidden items-center gap-7 lg:flex"
            aria-label="ناوبری اصلی"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeTab === link.id;
              const openInNewTab = link.id !== 'home' && !isActive;

              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  target={openInNewTab ? '_blank' : undefined}
                  rel={openInNewTab ? 'noopener noreferrer' : undefined}
                  onClick={link.id === 'home' ? handleHomeClick : () => setMobileMenuOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap py-1 text-sm font-bold text-inherit transition-opacity duration-200 hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current ${
                    isActive ? 'opacity-100' : 'opacity-75'
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-[2px] bg-current transition-opacity duration-200 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Order Cart Trigger + Quick Order CTA */}
          <div className="pointer-events-auto flex shrink-0 items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setCartOpen(true);
              }}
              className="relative inline-flex min-h-[42px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border-[1.5px] border-current px-3 py-1.5 text-xs font-bold text-inherit transition-opacity duration-200 hover:opacity-75 sm:px-4 sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
              aria-label={`باز کردن سبد سفارش (${toPersianDigits(totalCount)} محصول)`}
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">سبد سفارش</span>
              {totalCount > 0 && (
                <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full border border-current px-1.5 text-[11px] font-black tabular-nums">
                  {toPersianDigits(totalCount)}
                </span>
              )}
            </button>

            <a
              href="#order"
              target={activeTab !== 'order' ? '_blank' : undefined}
              rel={activeTab !== 'order' ? 'noopener noreferrer' : undefined}
              onClick={() => setMobileMenuOpen(false)}
              className="hidden min-h-[42px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border-[1.5px] border-current px-4 py-1.5 text-xs font-bold text-inherit transition-opacity duration-200 hover:opacity-75 sm:inline-flex sm:px-5 sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
            >
              <span>ثبت سفارش سریع</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border-[1.5px] border-current text-inherit lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
              aria-label={mobileMenuOpen ? 'بستن منو' : 'باز کردن منو'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-4 top-24 z-50 rounded-2xl border border-[#D5D7F8]/25 bg-[#27286A]/95 p-3 text-[#FBF7F4] shadow-2xl backdrop-blur-md lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="ناوبری موبایل">
            {NAV_LINKS.map((link) => {
              const isActive = activeTab === link.id;
              const openInNewTab = link.id !== 'home' && !isActive;

              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  target={openInNewTab ? '_blank' : undefined}
                  rel={openInNewTab ? 'noopener noreferrer' : undefined}
                  onClick={link.id === 'home' ? handleHomeClick : () => setMobileMenuOpen(false)}
                  className={`flex min-h-[44px] items-center justify-between rounded-xl px-3.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#FBF7F4]/15 text-[#FBF7F4]'
                      : 'text-[#FBF7F4]/85 hover:bg-[#FBF7F4]/10 hover:text-[#FBF7F4]'
                  }`}
                >
                  <span>{link.label}</span>
                  {openInNewTab && <ExternalLink className="h-3.5 w-3.5 opacity-60" />}
                </a>
              );
            })}
          </nav>
        </div>
      )}

      {/* Interactive Cart Drawer */}
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        activeTab={activeTab}
      />
    </>
  );
}
