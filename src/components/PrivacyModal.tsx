import { useEffect, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { Language, MobileApp } from '../types';
import { UI_COPY } from '../data/content';

interface PrivacyModalProps {
  app: MobileApp | null;
  lang: Language;
  onClose: () => void;
}

export function PrivacyModal({ app, lang, onClose }: PrivacyModalProps) {
  const [copied, setCopied] = useState(false);
  const copy = UI_COPY[lang];

  useEffect(() => {
    if (!app) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [app, onClose]);

  if (!app) return null;

  const handleCopyUrl = () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#privacy/${app.id}`;
    navigator.clipboard?.writeText(shareUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 backdrop-blur-xs p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl p-6 sm:p-8 text-zinc-900 dark:text-zinc-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-zinc-200 dark:border-zinc-800">
          <div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {app.name} <span aria-hidden="true">·</span> {copy.privacyPolicyBtn}
            </p>
            <h2
              id="privacy-modal-title"
              className="mt-1 text-2xl font-semibold tracking-tight font-display"
            >
              {app.name} — {copy.privacyPolicyBtn}
            </h2>
            <p className="mt-1.5 text-xs text-zinc-500 dark:text-zinc-400">
              {copy.lastUpdated}: {app.privacyUpdated[lang]}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.closeBtn}
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          {app.privacySections.map((sec, idx) => (
            <section key={idx} className="space-y-2">
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
                {sec.heading[lang]}
              </h3>
              <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-300 dark:tracking-[0.01em]">
                {sec.body[lang]}
              </p>
            </section>
          ))}
        </div>

        <div className="mt-8 pt-5 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleCopyUrl}
            className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{copied ? copy.copiedLink : copy.copyLinkBtn}</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] px-5 py-2 text-xs font-medium rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            {copy.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
