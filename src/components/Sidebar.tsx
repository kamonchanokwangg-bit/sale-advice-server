import { BRAND_LOGO_URL } from '../data/products';
import type { TranslationDict } from '../data/i18n';
import type { TabId, UserProfile } from '../types';
import { ResilientImage } from './ResilientImage';

interface SidebarProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  user: UserProfile | null;
  onOpenAuth: () => void;
  t: TranslationDict;
}

export function Sidebar({ activeTab, onSelectTab, user, onOpenAuth, t }: SidebarProps) {
  const navItems: { id: TabId; icon: string; label: string }[] = [
    { id: 'products', icon: 'shopping_cart', label: t.navProducts },
    { id: 'summary', icon: 'bar_chart', label: t.navSummary },
    { id: 'quotation', icon: 'description', label: t.navQuotation },
  ];

  return (
    <aside className="hidden md:flex md:w-64 md:flex-col md:shrink-0 min-h-screen bg-light-surface-container-lowest border-r border-light-outline-variant">
      <div className="p-gutter-md border-b border-light-outline-variant bg-light-primary text-light-on-primary">
        <div className="flex items-center gap-gutter-sm">
          <ResilientImage
            src={BRAND_LOGO_URL}
            alt="Siam Feed & Food Logo"
            className="w-11 h-11 rounded-full object-cover border-2 border-brand-gold shrink-0 bg-white"
            fallbackIcon="storefront"
          />
          <div className="min-w-0">
            <h1 className="font-headline text-[16px] leading-[22px] font-semibold text-light-on-primary truncate">
              {t.companyShort}
            </h1>
            <p className="font-body text-[12px] leading-[18px] text-light-on-primary-container opacity-90 truncate">
              {t.brandSub}
            </p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-gutter-md flex flex-col gap-gutter-xs" aria-label="Main Navigation">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded font-label text-[14px] leading-[20px] font-semibold transition-colors duration-150 text-left whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface hover:bg-light-surface-container-low'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                {item.icon}
              </span>
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-sm">
        <div className="bg-light-surface-container-low rounded-md p-gutter-sm border border-light-outline-variant">
          <div className="flex items-center justify-between gap-gutter-xs mb-gutter-xs">
            <span className="font-label text-[11px] leading-[16px] font-semibold text-light-on-surface-variant">
              {t.syncStatusLabel}
            </span>
            <span
              className={`px-gutter-sm py-0.5 rounded-full font-label text-[11px] leading-[16px] font-semibold ${
                user
                  ? 'bg-income-container text-on-income-container'
                  : 'bg-brand-gold text-light-on-surface'
              }`}
            >
              {user ? t.syncSynced : t.syncLocal}
            </span>
          </div>
          <p className="font-mono text-[13px] leading-[18px] text-light-on-surface-variant truncate">
            sale-advice-server
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenAuth}
          className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-brand-gold text-light-on-surface font-label text-[14px] leading-[20px] font-semibold hover:bg-light-secondary-container transition-colors duration-150 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
            account_circle
          </span>
          <span className="truncate">{user ? user.email : t.signInGmail}</span>
        </button>
      </div>
    </aside>
  );
}
