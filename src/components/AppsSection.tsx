import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { Language, MobileApp } from '../types';
import { MOBILE_APPS, UI_COPY } from '../data/content';
import { ResilientImage } from './ResilientImage';

interface AppsSectionProps {
  lang: Language;
  onOpenPrivacy: (app: MobileApp) => void;
  onOpenShowcase: (app: MobileApp) => void;
  compact?: boolean;
  onViewAll?: () => void;
}

export function AppsSection({
  lang,
  onOpenPrivacy,
  onOpenShowcase,
  compact = false,
  onViewAll,
}: AppsSectionProps) {
  const copy = UI_COPY[lang];

  return (
    <section className="space-y-10" aria-labelledby="apps-heading">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <h2
            id="apps-heading"
            className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
          >
            {copy.sectionTitles.apps}
          </h2>
          <p className="mt-1.5 text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-400">
            {copy.sectionTitles.appsSub}
          </p>
        </div>
        {compact && onViewAll ? (
          <button
            type="button"
            onClick={onViewAll}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <span>{copy.viewAll}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MOBILE_APPS.map((app) => (
          <article
            key={app.id}
            className="flex flex-col justify-between overflow-hidden rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
          >
            <div>
              <div className="aspect-[4/3] overflow-hidden bg-zinc-100 dark:bg-zinc-800 border-b border-zinc-200 dark:border-zinc-800">
                <button
                  type="button"
                  onClick={() => onOpenShowcase(app)}
                  className="w-full h-full block text-left focus-visible:outline-2 focus-visible:outline-blue-600"
                  aria-label={`${app.name} — ${copy.appDetailsBtn}`}
                >
                  <ResilientImage
                    src={app.imagePath}
                    alt={`${app.name} — ${app.tagline[lang]}`}
                    fallbackLabel={app.name}
                    className="w-full h-full object-cover transition-transform duration-200 hover:scale-[1.02]"
                    containerClassName="w-full h-full"
                  />
                </button>
              </div>

              <div className="p-6 sm:p-7">
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {app.platform} <span aria-hidden="true">·</span> {app.category[lang]}
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                  {app.name}
                </h3>
                <p className="mt-2 text-sm font-medium text-zinc-700 dark:text-zinc-200">
                  {app.tagline[lang]}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 dark:tracking-[0.01em]">
                  {app.description[lang]}
                </p>

                {!compact && (
                  <ul className="mt-5 pt-4 border-t border-zinc-200 dark:border-zinc-800 space-y-2 text-xs text-zinc-600 dark:text-zinc-300">
                    {app.highlights[lang].map((item, idx) => (
                      <li key={idx} className="leading-relaxed">
                        — {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className="px-6 sm:px-7 pb-6 pt-2 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onOpenShowcase(app)}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-medium rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors whitespace-nowrap shrink-0"
              >
                <span>{copy.appDetailsBtn}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <a
                href={`#privacy/${app.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenPrivacy(app);
                }}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0"
              >
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{copy.privacyPolicyBtn}</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
