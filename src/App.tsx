import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PortfolioSection } from './components/PortfolioSection';
import { ServicesSection } from './components/ServicesSection';
import { OrderFormSection, type OrderPrefill } from './components/OrderFormSection';
import { ContactHub } from './components/ContactHub';
import { Footer } from './components/Footer';
import { STUDIO_CONTACT, type OrderServiceType, type PortfolioItem } from './data/studioData';

export type PageTabId = 'home' | 'portfolio' | 'services' | 'order' | 'contact';

const VALID_TABS: PageTabId[] = ['home', 'portfolio', 'services', 'order', 'contact'];

const PAGE_TITLES: Record<PageTabId, string> = {
  home: `${STUDIO_CONTACT.brandName} | پورتفولیو طراحی گرافیک و هویت بصری`,
  portfolio: `${STUDIO_CONTACT.brandName} | نمونه‌کارها و مطالعات موردی`,
  services: `${STUDIO_CONTACT.brandName} | خدمات، پکیج‌ها و تعرفه‌ها`,
  order: `${STUDIO_CONTACT.brandName} | ثبت سفارش و بریف آنلاین پروژه`,
  contact: `${STUDIO_CONTACT.brandName} | درباره استودیو و ارتباط سریع`,
};

export function buildOrderUrl(params: {
  service?: OrderServiceType;
  budget?: string;
  ref?: string;
}): string {
  const sp = new URLSearchParams();
  if (params.service) sp.set('service', params.service);
  if (params.budget) sp.set('budget', params.budget);
  if (params.ref) sp.set('ref', params.ref);
  const query = sp.toString();
  return query ? `#order?${query}` : '#order';
}

function parseRouteFromHash(): { tab: PageTabId; prefill: OrderPrefill | null } {
  const rawHash = window.location.hash.replace(/^#/, '');
  const [tabPart, queryPart] = rawHash.split('?');
  const tab = VALID_TABS.includes(tabPart as PageTabId)
    ? (tabPart as PageTabId)
    : 'home';

  if (tab === 'order' && queryPart) {
    const sp = new URLSearchParams(queryPart);
    const service = sp.get('service') as OrderServiceType | null;
    const budget = sp.get('budget');
    const ref = sp.get('ref');
    if (service || budget || ref) {
      return {
        tab,
        prefill: {
          serviceType: service || 'طراحی لوگو',
          budget: budget || undefined,
          referenceNote: ref || undefined,
          timestamp: Date.now(),
        },
      };
    }
  }

  return { tab, prefill: null };
}

export default function App() {
  const initialRoute = parseRouteFromHash();
  const [activeTab, setActiveTab] = useState<PageTabId>(initialRoute.tab);
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const [orderPrefill, setOrderPrefill] = useState<OrderPrefill | null>(initialRoute.prefill);

  useEffect(() => {
    document.title = PAGE_TITLES[activeTab];
  }, [activeTab]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseRouteFromHash();
      setActiveTab(next.tab);
      if (next.prefill) setOrderPrefill(next.prefill);
      setSelectedProject(null);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const switchTab = (tabId: PageTabId) => {
    setSelectedProject(null);
    setActiveTab(tabId);
    if (window.location.hash !== `#${tabId}`) {
      window.history.pushState(null, '', `#${tabId}`);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const isHomeTab = activeTab === 'home';

  return (
    <div className="paper-grain flex min-h-screen flex-col bg-[#FBF7F4] text-[#27286A]">
      <Header activeTab={activeTab} onSelectTab={switchTab} />

      <main className="flex-1">
        {activeTab === 'home' && <Hero />}

        {activeTab === 'portfolio' && (
          <div className="pt-20 sm:pt-24">
            <PortfolioSection
              selectedProject={selectedProject}
              onSelectProject={setSelectedProject}
            />
          </div>
        )}

        {activeTab === 'services' && (
          <div className="pt-20 sm:pt-24">
            <ServicesSection />
          </div>
        )}

        {activeTab === 'order' && (
          <div className="pt-20 sm:pt-24">
            <OrderFormSection
              prefill={orderPrefill}
              onClearPrefill={() => setOrderPrefill(null)}
            />
          </div>
        )}

        {activeTab === 'contact' && (
          <div className="pt-20 sm:pt-24">
            <ContactHub showSection />
          </div>
        )}
      </main>

      {!isHomeTab && <Footer activeTab={activeTab} onSelectTab={switchTab} />}
      {!isHomeTab && activeTab !== 'contact' && <ContactHub showSection={false} />}
    </div>
  );
}
