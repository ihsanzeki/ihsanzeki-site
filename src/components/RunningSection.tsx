import { FormEvent, useState } from 'react';
import { ArrowUpRight, Plus, Trash2 } from 'lucide-react';
import { Language, TrainingNote } from '../types';
import { IMAGES, MARATHON_RECORDS, UI_COPY } from '../data/content';
import { ResilientImage } from './ResilientImage';

interface RunningSectionProps {
  lang: Language;
  trainingNotes: TrainingNote[];
  onAddNote: (note: Omit<TrainingNote, 'id' | 'isCustom'>) => void;
  onDeleteNote: (id: string) => void;
  compact?: boolean;
  onViewAll?: () => void;
}

export function RunningSection({
  lang,
  trainingNotes,
  onAddNote,
  onDeleteNote,
  compact = false,
  onViewAll,
}: RunningSectionProps) {
  const copy = UI_COPY[lang];
  const [raceFilter, setRaceFilter] = useState<'all' | 'marathon' | 'ultra'>('all');
  const [showAddForm, setShowAddForm] = useState(false);

  const [weekLabel, setWeekLabel] = useState('');
  const [dateRange, setDateRange] = useState('');
  const [distanceKm, setDistanceKm] = useState('');
  const [avgPace, setAvgPace] = useState('');
  const [keySession, setKeySession] = useState('');
  const [summary, setSummary] = useState('');

  const filteredRaces = MARATHON_RECORDS.filter((race) =>
    raceFilter === 'all' ? true : race.category === raceFilter
  );
  const displayedRaces = compact ? filteredRaces.slice(0, 3) : filteredRaces;
  const displayedNotes = compact ? trainingNotes.slice(0, 3) : trainingNotes;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!weekLabel.trim() || !summary.trim()) return;

    onAddNote({
      weekLabel: weekLabel.trim(),
      dateRange: dateRange.trim() || (lang === 'tr' ? 'Bu Hafta' : 'This Week'),
      distanceKm: parseFloat(distanceKm) || 0,
      avgPace: avgPace.trim() || '05:15 /km',
      keySession: keySession.trim() || (lang === 'tr' ? 'Uzun Koşu' : 'Long Run'),
      summary: summary.trim(),
    });

    setWeekLabel('');
    setDateRange('');
    setDistanceKm('');
    setAvgPace('');
    setKeySession('');
    setSummary('');
    setShowAddForm(false);
  };

  return (
    <section className="space-y-10" aria-labelledby="running-heading">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <h2
            id="running-heading"
            className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
          >
            {copy.sectionTitles.running}
          </h2>
          <p className="mt-1.5 text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-400">
            {copy.sectionTitles.runningSub}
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

      {!compact && (
        <div className="relative overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 aspect-[16/7] min-h-[220px]">
          <ResilientImage
            src={IMAGES.marathonCover}
            alt={
              lang === 'tr'
                ? 'Sabah erken saatlerde sahil koşu parkuru'
                : 'Early morning coastal marathon running path'
            }
            fallbackLabel="Coastal Marathon Training Route"
            className="w-full h-full object-cover"
            containerClassName="w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent flex items-end p-6 sm:p-8">
            <div className="max-w-xl text-white">
              <p className="text-xs text-zinc-300">
                30+ Maraton <span aria-hidden="true">·</span> İstanbul 10+&apos;lar Kulübü (16. Kez){' '}
                <span aria-hidden="true">·</span> Ultra &amp; Trail
              </p>
              <p className="mt-1.5 text-lg sm:text-2xl font-editorial font-medium leading-snug text-balance">
                {lang === 'tr'
                  ? '“Uzun mesafe koşusunda her sabah atılan düzenli adımlar, yarış günü ortaya çıkan sakinliğin temelidir.”'
                  : '“Steady morning miles build the quiet composure you rely on at kilometer thirty-five.”'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Completed Marathons */}
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            {copy.marathonsHeading}
          </h3>
          {!compact && (
            <div
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
              role="group"
              aria-label={copy.marathonsHeading}
            >
              {(['all', 'marathon', 'ultra'] as const).map((filterKey) => (
                <button
                  key={filterKey}
                  type="button"
                  onClick={() => setRaceFilter(filterKey)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    raceFilter === filterKey
                      ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                  }`}
                >
                  {copy.runningFilters[filterKey]}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {displayedRaces.map((race) => (
            <article
              key={race.id}
              className="flex flex-col justify-between rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 transition-colors"
            >
              <div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {race.date[lang]} <span aria-hidden="true">·</span> {race.location[lang]}
                </p>
                <h4 className="mt-2 text-lg font-semibold text-zinc-900 dark:text-zinc-50 tracking-tight">
                  {race.name[lang]}
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 dark:tracking-[0.01em]">
                  {race.note[lang]}
                </p>
              </div>

              <dl className="mt-6 pt-4 border-t border-zinc-200 dark:border-zinc-800 grid grid-cols-3 gap-3">
                <div>
                  <dt className="text-xs text-zinc-500 dark:text-zinc-400">{copy.distanceLabel}</dt>
                  <dd className="mt-0.5 text-sm font-medium font-mono-num text-zinc-900 dark:text-zinc-100">
                    {race.distanceLabel[lang]}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-zinc-500 dark:text-zinc-400">{race.metricTitle[lang]}</dt>
                  <dd className="mt-0.5 text-sm font-medium font-mono-num text-blue-600 dark:text-blue-400">
                    {race.metricValue[lang]}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-zinc-500 dark:text-zinc-400">{race.detailTitle[lang]}</dt>
                  <dd className="mt-0.5 text-sm font-medium font-mono-num text-zinc-900 dark:text-zinc-100">
                    {race.detailValue[lang]}
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>

      {/* Weekly Training Notes */}
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            {copy.trainingHeading}
          </h3>
          {!compact && (
            <button
              type="button"
              onClick={() => setShowAddForm((prev) => !prev)}
              className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copy.addTrainingBtn}</span>
            </button>
          )}
        </div>

        {showAddForm && !compact && (
          <form
            onSubmit={handleSubmit}
            className="rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <input
                type="text"
                required
                value={weekLabel}
                onChange={(e) => setWeekLabel(e.target.value)}
                placeholder={copy.trainingForm.weekLabel}
                className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-blue-600"
              />
              <input
                type="text"
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                placeholder={copy.trainingForm.dateRange}
                className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-blue-600"
              />
              <input
                type="number"
                step="0.1"
                value={distanceKm}
                onChange={(e) => setDistanceKm(e.target.value)}
                placeholder={copy.trainingForm.distanceKm}
                className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-blue-600"
              />
              <input
                type="text"
                value={avgPace}
                onChange={(e) => setAvgPace(e.target.value)}
                placeholder={copy.trainingForm.avgPace}
                className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-blue-600"
              />
            </div>
            <input
              type="text"
              value={keySession}
              onChange={(e) => setKeySession(e.target.value)}
              placeholder={copy.trainingForm.keySession}
              className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-blue-600"
            />
            <textarea
              required
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder={copy.trainingForm.summary}
              className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-blue-600"
            />
            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="min-h-[40px] px-4 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                {copy.trainingForm.cancel}
              </button>
              <button
                type="submit"
                className="min-h-[40px] px-5 py-2 text-xs font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              >
                {copy.trainingForm.save}
              </button>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {displayedNotes.map((note) => (
            <article
              key={note.id}
              className="flex flex-col justify-between rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {note.weekLabel} <span aria-hidden="true">·</span> {note.dateRange}
                  </p>
                  {note.isCustom && !compact && (
                    <button
                      type="button"
                      onClick={() => onDeleteNote(note.id)}
                      aria-label={copy.deleteNote}
                      className="text-zinc-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <div className="mt-3 flex items-baseline gap-4">
                  <span className="text-xl font-semibold font-mono-num text-zinc-900 dark:text-zinc-50">
                    {note.distanceKm} km
                  </span>
                  <span className="text-xs font-mono-num text-zinc-500 dark:text-zinc-400">
                    {note.avgPace}
                  </span>
                </div>

                <p className="mt-2 text-xs font-medium text-blue-600 dark:text-blue-400">
                  {copy.keySessionLabel}: {note.keySession}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 dark:tracking-[0.01em]">
                  {note.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
