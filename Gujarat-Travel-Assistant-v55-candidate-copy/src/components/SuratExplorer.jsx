'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { Inter, Noto_Sans_Gujarati } from 'next/font/google';
import { useLang } from '../lib/i18n';
import { DAY_STOPS, ALL_STOPS, I18N, TABS, DEFAULT_START, DEFAULT_BUDGET, STORAGE_KEY } from '../data/suratData';
import { singleStopUrl, routeUrl, completeRouteUrl, staySearchUrl, calcBudget, inr } from '../lib/suratHelpers';
import { SuratHeader, SuratHero, QuickTabs, SkylineBanner, SuratFooter } from './SuratChrome';
import DaySection from './DaySection';
import FoodAndMarkets from './FoodAndMarkets';
import BudgetEstimator from './BudgetEstimator';
import TripSidebar from './TripSidebar';
import { FoodFinderModal, MyTripModal } from './SuratModals';
import Toasts from './Toasts';

const inter = Inter({ subsets: ['latin'], variable: '--font-surat-inter', display: 'swap' });
const gujarati = Noto_Sans_Gujarati({ subsets: ['gujarati'], variable: '--font-surat-gu', display: 'swap' });

// The page has its own header and footer. Set to false if this page sits inside a layout that already has them.
const SHOW_OWN_CHROME = true;

export default function SuratExplorer() {
  const { lang, setLang } = useLang();
  const [activeTab, setActiveTab] = useState(TABS[0].id);
  const [start, setStart] = useState(DEFAULT_START);
  const [savedIds, setSavedIds] = useState([]);
  const [budget, setBudget] = useState(DEFAULT_BUDGET);
  const [showFood, setShowFood] = useState(false);
  const [foodFilter, setFoodFilter] = useState('all');
  const [showTrip, setShowTrip] = useState(false);
  const [copied, setCopied] = useState(false);
  const [openEssential, setOpenEssential] = useState('monday');
  const [printMode, setPrintMode] = useState('itinerary');
  const [toasts, setToasts] = useState([]);

  const t = useCallback((k) => (I18N[k] ? I18N[k][lang] : k), [lang]);
  const gu = lang === 'gu';

  // ---- toasts ----
  const notify = useCallback((key) => {
    const id = Date.now() + Math.random();
    setToasts((list) => [...list.slice(-2), { id, key }]);
    setTimeout(() => setToasts((list) => list.filter((x) => x.id !== id)), 2800);
  }, []);

  // ---- saved places (kept in this browser only) ----
  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      if (Array.isArray(raw)) setSavedIds(raw.filter((id) => ALL_STOPS.some((s) => s.id === id)));
    } catch {}
  }, []);
  const persist = (ids) => {
    setSavedIds(ids);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch {}
  };
  const toggleSave = (id) => {
    const on = savedIds.includes(id);
    persist(on ? savedIds.filter((x) => x !== id) : [...savedIds, id]);
    notify(on ? 'toastRemoved' : 'toastSaved');
  };
  const addAll = () => {
    persist(Array.from(new Set([...savedIds, ...ALL_STOPS.map((s) => s.id)])));
    notify('toastAddedAll');
  };
  const clearAll = () => {
    persist([]);
    notify('toastCleared');
  };

  // ---- language ----
  useEffect(() => {
    const prev = document.documentElement.lang;
    document.documentElement.lang = gu ? 'gu' : 'en';
    return () => {
      document.documentElement.lang = prev;
    };
  }, [gu]);
  const toggleLang = () => {
    setLang(gu ? 'en' : 'gu');
    setTimeout(() => notify('toastLang'), 0);
  };

  // ---- scrolling and active tab ----
  const jump = (id) => {
    setActiveTab(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  useEffect(() => {
    const els = TABS.map((x) => document.getElementById(x.id)).filter(Boolean);
    if (!els.length || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        const seen = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (seen[0]) setActiveTab(seen[0].target.id);
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0, 0.1, 0.4, 0.8] }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // ---- maps links: everything follows the starting point ----
  const stopUrl = (q) => singleStopUrl(q, start);
  const dayUrl = (n) => routeUrl(DAY_STOPS[n], start);
  const completeUrl = useMemo(() => completeRouteUrl(start), [start]);
  const stayUrl = useMemo(() => staySearchUrl(start), [start]);

  // ---- budget ----
  const result = useMemo(() => calcBudget(budget), [budget]);

  // ---- actions ----
  const planText = () => {
    const nm = (s) => (gu ? s.nameGu : s.name);
    const day = (n, label) => `${label}\n` + DAY_STOPS[n].map((s) => `${s.stopNumber}. ${nm(s)} (${gu ? s.openingHoursGu || s.openingHours : s.openingHours})`).join('\n');
    return [
      'SURAT EXPLORER – GUJARAT TRAVEL ASSISTANT',
      `${gu ? 'શરૂઆત' : 'Starting point'}: ${start}`,
      '',
      day(1, t('day1Title')),
      '',
      day(2, t('day2Title')),
      '',
      `${t('day3Title')}\n` + DAY_STOPS[3].map((s) => `${s.stopNumber}. ${nm(s)}`).join('\n'),
      '',
      `${t('resTotal')}: ${inr(result.total)} (${inr(result.perPerson)} ${t('perPerson')}) · ${result.people}, ${budget.days} ${t('day')}`,
    ].join('\n');
  };
  const copyPlan = async () => {
    try {
      await navigator.clipboard.writeText(planText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
      notify('toastCopied');
    } catch {
      notify('toastCopyFail');
    }
  };
  const sharePlan = () => {
    const msg = `*${t('heroTitle')} – ${t('brand')}*\n${t('day1Title')}\n${t('day2Title')}\n${t('day3Title')}\n${t('resTotal')} (${budget.days}): ${inr(result.total)}`;
    window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank', 'noopener,noreferrer');
    notify('toastShare');
  };
  const print = (mode) => {
    setPrintMode(mode);
    notify('toastPdf');
    setTimeout(() => window.print(), 250);
  };
  const resetPlan = () => {
    setStart(DEFAULT_START);
    setBudget(DEFAULT_BUDGET);
    notify('toastReset');
  };
  const openFood = (filter) => {
    setFoodFilter(filter || 'all');
    setShowFood(true);
  };
  const toggleEssential = (id) => setOpenEssential((cur) => (cur === id ? null : id));
  const safetyJump = () => {
    setOpenEssential('safety');
    notify('toastSafety');
    setTimeout(() => document.getElementById('essentials')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  };

  const dayProps = { lang, t, savedIds, onToggleSave: toggleSave, getStopUrl: stopUrl, onOpenFood: openFood, onRoute: () => notify('toastRoute') };

  return (
    <div className={`surat-root ${inter.variable} ${gujarati.variable}`} data-print={printMode}>
      <div
        className="min-h-screen flex flex-col bg-cream text-slate-800"
        style={{
          fontFamily: gu
            ? 'var(--font-surat-gu, "Noto Sans Gujarati"), var(--font-surat-inter, Inter), system-ui, "Segoe UI", Arial, sans-serif'
            : 'var(--font-surat-inter, Inter), ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Arial, "Noto Sans Gujarati", sans-serif',
          lineHeight: gu ? 1.7 : undefined,
        }}
        lang={gu ? 'gu' : 'en'}
      >
        {SHOW_OWN_CHROME ? (
          <SuratHeader homeHref={gu ? '/gu' : '/'} t={t} savedCount={savedIds.length} onMyTrip={() => setShowTrip(true)} onToggleLang={toggleLang} onOpenFood={openFood} stayUrl={stayUrl} onStay={() => notify('toastStay')} />
        ) : null}
        <SuratHero t={t} copied={copied} onAddAll={addAll} onCopy={copyPlan} onShare={sharePlan} />
        <QuickTabs t={t} activeTab={activeTab} onTab={jump} />

        <main className="max-w-[1240px] w-full mx-auto px-4 py-8 flex-1">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 space-y-10 min-w-0">
              <div className="bg-white border border-navy/10 rounded-2xl p-4 shadow-sm print:hidden">
                <label htmlFor="start-point" className="block text-xs font-bold text-navy-deep uppercase tracking-wider mb-1">
                  {t('startTitle')}
                </label>
                <input
                  id="start-point"
                  type="text"
                  value={start}
                  onChange={(e) => setStart(e.target.value)}
                  placeholder={t('startPlaceholder')}
                  className="w-full px-3 py-2.5 text-sm bg-white border border-navy/25 rounded-xl focus:outline-none focus:border-navy-deep focus:ring-2 focus:ring-gold"
                />
                <p className="text-xs text-slate-600 mt-1.5">{t('startHelp')}</p>
              </div>
              <p className="hidden print:block text-sm">{t('startTitle').split('(')[0]}: <strong>{start}</strong></p>

              <DaySection
                {...dayProps}
                id="day-1"
                kicker={t('day1Kicker')}
                areas={t('day1Areas')}
                title={t('day1Title')}
                desc={t('day1Desc')}
                routeUrl={dayUrl(1)}
                routeLabel={t('day1Route')}
                stops={DAY_STOPS[1]}
              />
              <DaySection
                {...dayProps}
                id="day-2"
                kicker={t('day2Kicker')}
                areas={t('day2Areas')}
                title={t('day2Title')}
                desc={t('day2Desc')}
                routeUrl={dayUrl(2)}
                routeLabel={t('day2Route')}
                stops={DAY_STOPS[2]}
                notice={{ title: t('aquariumTitle'), badge: t('aquariumBadge'), text: t('aquariumText') }}
              />
              <DaySection
                {...dayProps}
                id="day-3"
                kicker={t('day3Kicker')}
                title={t('day3Title')}
                desc={t('day3Desc')}
                routeUrl={dayUrl(3)}
                routeLabel={t('day3Route')}
                stops={DAY_STOPS[3]}
              />
              <FoodAndMarkets lang={lang} t={t} onOpenFood={openFood} getStopUrl={stopUrl} />
              <BudgetEstimator b={budget} setB={setBudget} r={result} t={t} onPrintWithBudget={() => print('budget')} />
            </div>

            <div className="lg:col-span-4 min-w-0">
              <TripSidebar
                lang={lang}
                t={t}
                savedCount={savedIds.length}
                copied={copied}
                completeRoute={completeUrl}
                stayUrl={stayUrl}
                openEssential={openEssential}
                onToggleEssential={toggleEssential}
                onRoute={() => notify('toastRoute')}
                onPrintItinerary={() => print('itinerary')}
                onReset={resetPlan}
                onAddAll={addAll}
                onCopy={copyPlan}
                onShare={sharePlan}
                onStay={() => notify('toastStay')}
                onSafety={safetyJump}
              />
            </div>
          </div>
        </main>

        <SkylineBanner t={t} />
        {SHOW_OWN_CHROME ? <SuratFooter t={t} onJump={jump} /> : null}
      </div>

      {showFood ? <FoodFinderModal lang={lang} t={t} filter={foodFilter} setFilter={setFoodFilter} onClose={() => setShowFood(false)} /> : null}
      {showTrip ? <MyTripModal lang={lang} t={t} savedIds={savedIds} onRemove={toggleSave} onClear={clearAll} onClose={() => setShowTrip(false)} /> : null}
      <Toasts toasts={toasts} t={t} />
    </div>
  );
}
