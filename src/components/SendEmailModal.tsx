import { useEffect, useState } from 'react';
import type { TranslationDict } from '../data/i18n';

interface SendEmailModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultSubject: string;
  defaultBody: string;
  onDownloadPdf: () => Promise<void>;
  onCopySuccess: () => void;
  t: TranslationDict;
}

export function SendEmailModal({
  isOpen,
  onClose,
  defaultSubject,
  defaultBody,
  onDownloadPdf,
  onCopySuccess,
  t,
}: SendEmailModalProps) {
  const [recipient, setRecipient] = useState('');
  const [subject, setSubject] = useState(defaultSubject);
  const [body, setBody] = useState(defaultBody);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSubject(defaultSubject);
      setBody(defaultBody);
    }
  }, [isOpen, defaultSubject, defaultBody]);

  if (!isOpen) return null;

  const mailtoHref = `mailto:${encodeURIComponent(recipient.trim())}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${subject}\n\n${body}`);
      onCopySuccess();
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const handleDownloadAttach = async () => {
    setIsDownloading(true);
    try {
      await onDownloadPdf();
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-light-on-surface/50 flex items-center justify-center p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="email-modal-title"
    >
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg max-w-lg w-full p-gutter-lg flex flex-col gap-gutter-md shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span
              className="material-symbols-outlined text-light-primary text-[22px]"
              aria-hidden="true"
            >
              mail
            </span>
            <h3
              id="email-modal-title"
              className="font-headline text-[20px] leading-[28px] font-semibold text-light-on-surface"
            >
              {t.emailModalTitle}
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

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-[12px] leading-[16px] font-semibold text-light-on-surface-variant">
            {t.emailToLabel}
          </span>
          <input
            type="email"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            placeholder="customer@example.com"
            className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-[14px] leading-[20px] text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          />
        </label>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-[12px] leading-[16px] font-semibold text-light-on-surface-variant">
            {t.emailSubjectLabel}
          </span>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-[14px] leading-[20px] text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          />
        </label>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-[12px] leading-[16px] font-semibold text-light-on-surface-variant">
            {t.emailMessageLabel}
          </span>
          <textarea
            rows={8}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-mono text-[12px] leading-[18px] text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          />
        </label>

        <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
          <a
            href={mailtoHref}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-[14px] leading-[20px] font-semibold hover:bg-light-primary-container transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              send
            </span>
            <span>{t.emailOpenAppBtn}</span>
          </a>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
            <button
              type="button"
              disabled={isDownloading}
              onClick={handleDownloadAttach}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-brand-gold text-light-on-surface font-label text-[13px] leading-[18px] font-semibold hover:bg-light-secondary-container transition-colors cursor-pointer disabled:opacity-60"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                picture_as_pdf
              </span>
              <span>{t.emailDownloadAttachBtn}</span>
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-[13px] leading-[18px] font-semibold hover:bg-light-surface-container transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                content_copy
              </span>
              <span>{t.emailCopyTextBtn}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
