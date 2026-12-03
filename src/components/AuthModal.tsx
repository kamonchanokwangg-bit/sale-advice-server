import { useState, type FormEvent } from 'react';
import type { TranslationDict } from '../data/i18n';
import type { UserProfile } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile | null;
  onSignIn: (email: string) => void;
  onSignOut: () => void;
  t: TranslationDict;
}

export function AuthModal({
  isOpen,
  onClose,
  user,
  onSignIn,
  onSignOut,
  t,
}: AuthModalProps) {
  const [email, setEmail] = useState(user?.email || 'sale.siamfeed@gmail.com');

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim() || 'sale.siamfeed@gmail.com';
    onSignIn(cleaned);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-light-on-surface/50 flex items-center justify-center p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md shadow-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-gutter-sm">
            <span
              className="material-symbols-outlined text-light-primary text-[22px]"
              aria-hidden="true"
            >
              cloud_sync
            </span>
            <h3
              id="auth-modal-title"
              className="font-headline text-[20px] leading-[28px] font-semibold text-light-on-surface"
            >
              {t.authModalTitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-8 h-8 rounded-full hover:bg-light-surface-container flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <p className="font-body text-[14px] leading-[20px] text-light-on-surface-variant">
          {t.authModalDesc}
        </p>

        {user && (
          <div className="bg-income-container text-on-income-container rounded-md p-gutter-sm flex items-center justify-between gap-gutter-sm">
            <div className="min-w-0">
              <p className="font-label text-[14px] leading-[20px] font-semibold truncate">
                {user.email}
              </p>
              <p className="font-body text-[12px] leading-[18px]">
                Connected to sale-advice-server
              </p>
            </div>
            <button
              type="button"
              onClick={onSignOut}
              className="px-gutter-sm py-gutter-xs rounded bg-light-surface-container-lowest text-expense font-label text-[11px] leading-[16px] font-semibold shrink-0 cursor-pointer"
            >
              {t.authSignOut}
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-[12px] leading-[16px] font-semibold text-light-on-surface-variant">
              {t.authEmailLabel}
            </span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.authEmailPlaceholder}
              className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-mono text-[13px] leading-[18px] text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </label>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-[14px] leading-[20px] font-semibold hover:bg-light-primary-container transition-colors duration-150 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              login
            </span>
            <span>{t.signInGmail}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
