import { BRAND_LOGO_URL } from '../data/products';
import type { TranslationDict } from '../data/i18n';
import type { Language, TabId, UserProfile } from '../types';
import { ResilientImage } from './ResilientImage';

interface HeaderProps {
  activeTab: TabId;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  user: UserProfile | null;
  onOpenAuth: () => void;
  t: TranslationDict;
}

const LANG_OPTIONS: { id: Language; label: string }[] = [
  { id: 'th', label: 'ไทย' },
  { id: 'en', label: 'EN' },
  { id: 'zh', label: '中文' },
  { id: 'my', label: 'မြန်မာ' },
];

export function Header({
  activeTab,
  lang,
  onChangeLang,
  user,
  onOpenAuth,
  t,
}: HeaderProps) {
  const titleMap: Record<TabId, string> = {
    products: t.navProducts,
    summary: t.navSummary,
    quotation: t.navQuotation,
  };

  return (
    <header className="sticky top-0 z-20 bg-light-surface-container-lowest border-b border-light-outline-variant px-gutter-md md:px-gutter-lg py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
      <div className="flex items-center gap-gutter-sm min-w-0">
        <ResilientImage
          src={BRAND_LOGO_URL}
          alt="Siam Feed & Food Logo"
          className="w-9 h-9 rounded-full object-cover border border-light-primary md:hidden shrink-0 bg-white"
          fallbackIcon="storefront"
        />
        <div className="min-w-0">
          <h2 className="font-headline text-[20px] leading-[28px] font-semibold text-light-on-surface truncate">
            {titleMap[activeTab]}
          </h2>
          <p className="font-body text-[12px] leading-[18px] text-light-on-surface-variant hidden sm:block truncate">
            {t.companyFull}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-gutter-sm flex-wrap">
        <div
          className="inline-flex items-center bg-light-surface-container-low rounded-full p-gutter-xs border border-light-outline-variant"
          role="group"
          aria-label="Language Switcher"
        >
          {LANG_OPTIONS.map((option) => {
            const isActive = lang === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onChangeLang(option.id)}
                className={`px-gutter-sm py-gutter-xs rounded-full font-label text-[11px] leading-[16px] font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onOpenAuth}
          className="md:hidden inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-brand-gold text-light-on-surface font-label text-[11px] leading-[16px] font-semibold whitespace-nowrap cursor-pointer"
        >
          <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
            account_circle
          </span>
          <span>{user ? t.syncSynced : 'Gmail'}</span>
        </button>
      </div>
    </header>
  );
}
