import { useMemo, useState } from 'react';
import { ArrowLeft, Check, Copy, Plus, ShieldCheck, Trash2 } from 'lucide-react';
import { Language, MobileApp } from '../types';
import { UI_COPY } from '../data/content';
import { ResilientImage } from './ResilientImage';

interface AppShowcaseViewProps {
  app: MobileApp;
  lang: Language;
  onBack: () => void;
  onOpenPrivacy: (app: MobileApp) => void;
}

interface TripExpense {
  id: string;
  payer: string;
  title: string;
  amountEur: number;
}

const DEFAULT_EXPENSES: TripExpense[] = [
  { id: '1', payer: 'İhsan', title: 'Konaklama / Stay', amountEur: 240 },
  { id: '2', payer: 'Deniz', title: 'Akşam Yemeği / Dinner', amountEur: 84 },
  { id: '3', payer: 'Can', title: 'Tren Biletleri / Rail', amountEur: 66 },
];

export function AppShowcaseView({
  app,
  lang,
  onBack,
  onOpenPrivacy,
}: AppShowcaseViewProps) {
  const copy = UI_COPY[lang];
  const [copiedAppLink, setCopiedAppLink] = useState(false);

  // Interactive demo state for Split&Travel
  const [expenses, setExpenses] = useState<TripExpense[]>(DEFAULT_EXPENSES);
  const [payer, setPayer] = useState('İhsan');
  const [expTitle, setExpTitle] = useState('');
  const [expAmount, setExpAmount] = useState('');

  // Interactive demo state for My Running Assistant
  const [targetDistanceKm, setTargetDistanceKm] = useState<number>(42.195);
  const [targetHours, setTargetHours] = useState<number>(3);
  const [targetMinutes, setTargetMinutes] = useState<number>(30);
  const [splitStrategy, setSplitStrategy] = useState<'even' | 'negative'>('negative');

  const handleCopyShowcaseUrl = () => {
    const url = `${window.location.origin}${window.location.pathname}#app/${app.id}`;
    navigator.clipboard?.writeText(url).then(() => {
      setCopiedAppLink(true);
      setTimeout(() => setCopiedAppLink(false), 1800);
    });
  };

  // Split&Travel Minimum Transfer Calculator
  const settlements = useMemo(() => {
    const participants = ['İhsan', 'Deniz', 'Can'];
    const total = expenses.reduce((sum, item) => sum + item.amountEur, 0);
    const share = total / participants.length;
    const balances = participants.map((name) => {
      const paid = expenses
        .filter((e) => e.payer === name)
        .reduce((s, e) => s + e.amountEur, 0);
      return { name, balance: Number((paid - share).toFixed(2)) };
    });

    const debtors = balances
      .filter((b) => b.balance < -0.01)
      .map((b) => ({ ...b, amount: Math.abs(b.balance) }));
    const creditors = balances
      .filter((b) => b.balance > 0.01)
      .map((b) => ({ ...b, amount: b.balance }));

    const transfers: { from: string; to: string; amount: number }[] = [];
    let i = 0;
    let j = 0;
    while (i < debtors.length && j < creditors.length) {
      const amt = Math.min(debtors[i].amount, creditors[j].amount);
      if (amt > 0.01) {
        transfers.push({
          from: debtors[i].name,
          to: creditors[j].name,
          amount: Number(amt.toFixed(2)),
        });
      }
      debtors[i].amount -= amt;
      creditors[j].amount -= amt;
      if (debtors[i].amount <= 0.01) i++;
      if (creditors[j].amount <= 0.01) j++;
    }
    return { total, share, transfers };
  }, [expenses]);

  // My Running Assistant Pace & Split Calculator
  const racePlan = useMemo(() => {
    const totalSeconds = Math.max(600, targetHours * 3600 + targetMinutes * 60);
    const avgSecPerKm = totalSeconds / targetDistanceKm;

    const formatPace = (secPerKm: number) => {
      const m = Math.floor(secPerKm / 60);
      const s = Math.round(secPerKm % 60);
      const adjM = s === 60 ? m + 1 : m;
      const adjS = s === 60 ? 0 : s;
      return `${String(adjM).padStart(2, '0')}:${String(adjS).padStart(2, '0')} /km`;
    };

    const formatClock = (sec: number) => {
      const h = Math.floor(sec / 3600);
      const m = Math.floor((sec % 3600) / 60);
      const s = Math.round(sec % 60);
      return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    };

    const checkpoints =
      targetDistanceKm >= 40
        ? [5, 10, 21.1, 30, 42.2]
        : targetDistanceKm >= 20
        ? [5, 10, 15, 21.1]
        : [2, 5, 8, 10];

    const splits = checkpoints
      .filter((km) => km <= targetDistanceKm + 0.1)
      .map((km) => {
        const progress = km / targetDistanceKm;
        const factor =
          splitStrategy === 'negative'
            ? progress <= 0.5
              ? 1.018
              : 0.982
            : 1;
        const estSec =
          splitStrategy === 'negative'
            ? progress <= 0.5
              ? km * avgSecPerKm * 1.018
              : targetDistanceKm * 0.5 * avgSecPerKm * 1.018 +
                (km - targetDistanceKm * 0.5) * avgSecPerKm * 0.982
            : km * avgSecPerKm;
        return {
          km,
          pace: formatPace(avgSecPerKm * factor),
          elapsed: formatClock(Math.min(totalSeconds, estSec)),
        };
      });

    return {
      avgPace: formatPace(avgSecPerKm),
      easyZone: `${formatPace(avgSecPerKm + 45)} – ${formatPace(avgSecPerKm + 65)}`,
      thresholdZone: formatPace(Math.max(180, avgSecPerKm - 18)),
      splits,
    };
  }, [targetDistanceKm, targetHours, targetMinutes, splitStrategy]);

  const handleAddExpense = () => {
    const val = parseFloat(expAmount);
    if (!expTitle.trim() || Number.isNaN(val) || val <= 0) return;
    setExpenses((prev) => [
      ...prev,
      { id: `${Date.now()}`, payer, title: expTitle.trim(), amountEur: val },
    ]);
    setExpTitle('');
    setExpAmount('');
  };

  return (
    <article className="space-y-14">
      {/* Top Breadcrumb & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{copy.backToApps}</span>
        </button>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleCopyShowcaseUrl}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0"
          >
            {copiedAppLink ? (
              <Check className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{copiedAppLink ? copy.copiedLink : copy.copyLinkBtn}</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenPrivacy(app)}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-medium rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors whitespace-nowrap shrink-0"
          >
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{copy.privacyPolicyBtn}</span>
          </button>
        </div>
      </div>

      {/* Product Split Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              {app.platform} <span aria-hidden="true">·</span> {app.category[lang]}
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight font-display text-zinc-900 dark:text-zinc-50 text-balance">
              {app.name}
            </h1>
            <p className="text-lg font-medium text-zinc-700 dark:text-zinc-200 leading-snug">
              {app.tagline[lang]}
            </p>
            <p className="text-base leading-[1.7] text-zinc-600 dark:text-zinc-300 dark:tracking-[0.01em] max-w-[65ch]">
              {app.showcaseLead[lang]}
            </p>
          </div>

          <ul className="space-y-2.5 pt-4 border-t border-zinc-200 dark:border-zinc-800 text-sm text-zinc-700 dark:text-zinc-200">
            {app.highlights[lang].map((item, idx) => (
              <li key={idx}>— {item}</li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 aspect-[4/3] lg:h-full">
            <ResilientImage
              src={app.imagePath}
              alt={`${app.name} showcase`}
              fallbackLabel={app.name}
              className="w-full h-full object-cover"
              containerClassName="w-full h-full"
            />
          </div>
        </div>
      </div>

      {/* 3 Core Product Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-zinc-200 dark:border-zinc-800">
        {app.pillars.map((pillar, idx) => (
          <div
            key={idx}
            className="rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 space-y-2.5"
          >
            <p className="text-xs font-mono-num text-zinc-400 dark:text-zinc-500">
              0{idx + 1}.
            </p>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 tracking-tight">
              {pillar.title[lang]}
            </h2>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 dark:tracking-[0.01em]">
              {pillar.detail[lang]}
            </p>
          </div>
        ))}
      </div>

      {/* Interactive Product Demo: Split&Travel */}
      {app.id === 'splitandtravel' && (
        <section className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-4 border-b border-zinc-200 dark:border-zinc-800">
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {lang === 'tr'
                  ? 'Canlı Ürün Önizlemesi'
                  : 'Interactive Product Preview'}
              </p>
              <h2 className="mt-1 text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                {lang === 'tr'
                  ? 'Minimum Transfer Hesaplayıcı (Örnek Gezi)'
                  : 'Minimum-Transfer Settlement Simulator'}
              </h2>
            </div>
            <p className="text-sm font-mono-num text-zinc-700 dark:text-zinc-200">
              {lang === 'tr' ? 'Toplam' : 'Total'}: €{settlements.total.toFixed(2)}{' '}
              <span aria-hidden="true">·</span>{' '}
              {lang === 'tr' ? 'Kişi başı' : 'Per person'}: €
              {settlements.share.toFixed(2)}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <select
                  value={payer}
                  onChange={(e) => setPayer(e.target.value)}
                  className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100"
                >
                  <option value="İhsan">İhsan</option>
                  <option value="Deniz">Deniz</option>
                  <option value="Can">Can</option>
                </select>
                <input
                  type="text"
                  value={expTitle}
                  onChange={(e) => setExpTitle(e.target.value)}
                  placeholder={lang === 'tr' ? 'Harcama adı' : 'Expense item'}
                  className="sm:col-span-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400"
                />
                <div className="flex gap-2">
                  <input
                    type="number"
                    min="1"
                    step="0.5"
                    value={expAmount}
                    onChange={(e) => setExpAmount(e.target.value)}
                    placeholder="EUR"
                    className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3 py-2 text-xs font-mono-num text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400"
                  />
                  <button
                    type="button"
                    onClick={handleAddExpense}
                    aria-label={lang === 'tr' ? 'Harcama Ekle' : 'Add Expense'}
                    className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors shrink-0"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="divide-y divide-zinc-200 dark:divide-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-800">
                {expenses.map((item) => (
                  <div
                    key={item.id}
                    className="px-4 py-3 flex items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <span className="font-medium text-zinc-900 dark:text-zinc-100">
                        {item.title}
                      </span>
                      <span className="text-zinc-500 dark:text-zinc-400">
                        {' '}
                        <span aria-hidden="true">·</span> {item.payer}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono-num font-medium text-zinc-900 dark:text-zinc-100">
                        €{item.amountEur.toFixed(2)}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setExpenses((prev) => prev.filter((x) => x.id !== item.id))
                        }
                        aria-label="Remove expense"
                        className="text-zinc-400 hover:text-rose-600 dark:hover:text-rose-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 p-5 space-y-4">
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {lang === 'tr'
                  ? 'Önerilen Net Ödemeler'
                  : 'Optimized Settlement Transfers'}
              </h3>
              {settlements.transfers.length === 0 ? (
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {lang === 'tr'
                    ? 'Tüm hesaplar dengede.'
                    : 'All balances are settled.'}
                </p>
              ) : (
                <ul className="space-y-3">
                  {settlements.transfers.map((tr, idx) => (
                    <li
                      key={idx}
                      className="flex items-center justify-between text-sm pb-2.5 border-b border-zinc-200 dark:border-zinc-800 last:border-b-0 last:pb-0"
                    >
                      <span className="text-zinc-700 dark:text-zinc-200">
                        <strong>{tr.from}</strong> → <strong>{tr.to}</strong>
                      </span>
                      <span className="font-mono-num font-semibold text-blue-600 dark:text-blue-400">
                        €{tr.amount.toFixed(2)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Interactive Product Demo: My Running Assistant */}
      {app.id === 'myrunningassistant' && (
        <section className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-4 border-b border-zinc-200 dark:border-zinc-800">
            <div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {lang === 'tr'
                  ? 'Canlı Ürün Önizlemesi'
                  : 'Interactive Product Preview'}
              </p>
              <h2 className="mt-1 text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                {lang === 'tr'
                  ? 'Yarış Temposu ve Split Planlayıcı'
                  : 'Race Pace & Split Strategy Planner'}
              </h2>
            </div>

            <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
              <button
                type="button"
                onClick={() => setSplitStrategy('negative')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  splitStrategy === 'negative'
                    ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400'
                }`}
              >
                Negative Split
              </button>
              <button
                type="button"
                onClick={() => setSplitStrategy('even')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  splitStrategy === 'even'
                    ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400'
                }`}
              >
                {lang === 'tr' ? 'Sabit Tempo' : 'Even Pace'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 space-y-4">
              <div className="grid grid-cols-3 gap-3">
                <label className="col-span-3 sm:col-span-1 space-y-1">
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">
                    {lang === 'tr' ? 'Mesafe' : 'Distance'}
                  </span>
                  <select
                    value={targetDistanceKm}
                    onChange={(e) => setTargetDistanceKm(Number(e.target.value))}
                    className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100"
                  >
                    <option value={42.195}>42.2K</option>
                    <option value={21.0975}>21.1K</option>
                    <option value={10}>10K</option>
                  </select>
                </label>

                <label className="space-y-1">
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">
                    {lang === 'tr' ? 'Saat' : 'Hours'}
                  </span>
                  <input
                    type="number"
                    min={0}
                    max={8}
                    value={targetHours}
                    onChange={(e) => setTargetHours(Number(e.target.value) || 0)}
                    className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3 py-2 text-xs font-mono-num text-zinc-900 dark:text-zinc-100"
                  />
                </label>

                <label className="space-y-1">
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">
                    {lang === 'tr' ? 'Dakika' : 'Minutes'}
                  </span>
                  <input
                    type="number"
                    min={0}
                    max={59}
                    value={targetMinutes}
                    onChange={(e) => setTargetMinutes(Number(e.target.value) || 0)}
                    className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3 py-2 text-xs font-mono-num text-zinc-900 dark:text-zinc-100"
                  />
                </label>
              </div>

              <dl className="grid grid-cols-1 gap-3 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 p-4">
                <div className="flex items-center justify-between text-xs">
                  <dt className="text-zinc-500 dark:text-zinc-400">
                    {lang === 'tr' ? 'Hedef Ortalama Tempo' : 'Target Average Pace'}
                  </dt>
                  <dd className="font-mono-num font-semibold text-blue-600 dark:text-blue-400">
                    {racePlan.avgPace}
                  </dd>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <dt className="text-zinc-500 dark:text-zinc-400">
                    {lang === 'tr' ? 'Eşik Antrenman Bölgesi' : 'Threshold Training Pace'}
                  </dt>
                  <dd className="font-mono-num font-medium text-zinc-900 dark:text-zinc-100">
                    {racePlan.thresholdZone}
                  </dd>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <dt className="text-zinc-500 dark:text-zinc-400">
                    {lang === 'tr' ? 'Kolay Koşu Bölgesi' : 'Easy Run Zone'}
                  </dt>
                  <dd className="font-mono-num font-medium text-zinc-900 dark:text-zinc-100">
                    {racePlan.easyZone}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-7 overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-zinc-50 dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400">
                  <tr>
                    <th className="px-4 py-3 font-medium">
                      {lang === 'tr' ? 'Kontrol Noktası' : 'Checkpoint'}
                    </th>
                    <th className="px-4 py-3 font-medium">
                      {lang === 'tr' ? 'Hedef Tempo' : 'Target Pace'}
                    </th>
                    <th className="px-4 py-3 font-medium">
                      {lang === 'tr' ? 'Geçiş Süresi' : 'Split Time'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                  {racePlan.splits.map((row) => (
                    <tr key={row.km}>
                      <td className="px-4 py-3 font-mono-num font-medium text-zinc-900 dark:text-zinc-100">
                        {row.km} km
                      </td>
                      <td className="px-4 py-3 font-mono-num text-zinc-600 dark:text-zinc-300">
                        {row.pace}
                      </td>
                      <td className="px-4 py-3 font-mono-num font-semibold text-blue-600 dark:text-blue-400">
                        {row.elapsed}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
