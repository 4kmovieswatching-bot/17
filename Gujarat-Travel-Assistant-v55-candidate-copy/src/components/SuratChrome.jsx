'use client';

import { Bookmark, Compass, PlusCircle, Copy, Check, Share2 } from 'lucide-react';
import { TABS } from '../data/suratData';

// Sticky dark navy header: brand, links, My Trip count, EN / ગુજરાતી toggle.
export function SuratHeader({ homeHref = '/', t, savedCount, onMyTrip, onToggleLang, onOpenFood, stayUrl, onStay }) {
  const link = 'hover:text-gold transition';
  return (
    <header className="bg-navy-deep text-white sticky top-0 z-40 shadow-md border-b border-gold/30 print:hidden">
      <div className="max-w-[1240px] mx-auto px-4 h-16 flex items-center justify-between gap-3">
        <a href={homeHref} className="flex items-center gap-2.5 min-w-0">
          <span className="w-9 h-9 shrink-0 rounded-lg bg-gold text-navy-deep flex items-center justify-center font-extrabold text-lg shadow" aria-hidden="true">G</span>
          <span className="min-w-0">
            <span className="font-bold text-sm sm:text-lg tracking-tight block leading-none truncate">{t('brand')}</span>
            <span className="text-[10px] sm:text-[11px] text-gold tracking-wide block truncate">{t('tagline')}</span>
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-white/90" aria-label="Primary">
          <a href="#day-1" className={link}>{t('navDestinations')}</a>
          <button type="button" onClick={() => onOpenFood('all')} className={link}>{t('navFood')}</button>
          <a href={stayUrl} onClick={onStay} target="_blank" rel="noopener noreferrer" className={link}>{t('navStay')}</a>
          <a href="#budget-estimator" className={link}>{t('navBudget')}</a>
        </nav>
        <div className="flex items-center gap-2 shrink-0">
          <button type="button" onClick={onMyTrip} className="inline-flex items-center gap-1.5 bg-navy-light hover:bg-navy border border-gold/40 text-xs font-semibold px-2.5 sm:px-3 py-1.5 rounded-lg transition">
            <Bookmark className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
            <span>{t('myTrip')} <span aria-live="polite">{savedCount}</span></span>
          </button>
          <button type="button" onClick={onToggleLang} className="bg-gold hover:bg-gold-hover text-navy-deep font-bold text-xs px-3 py-1.5 rounded-lg transition" aria-label="English / ગુજરાતી">
            {t('langBtn')}
          </button>
        </div>
      </div>
    </header>
  );
}

// Gold line-art card: fort, clock tower, sun and river in one outline drawing.
function LineArt() {
  return (
    <svg viewBox="0 0 360 200" className="block w-full h-auto" role="img" aria-label="Line art of Surat fort, clock tower and the Tapi river" fill="none" stroke="#FFC928" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="285" cy="52" r="22" />
      <path d="M285 18v-8M285 94v8M251 52h-8M327 52h-8M261 28l-6-6M315 82l6 6M261 76l-6 6M315 22l6-6" opacity=".7" />
      {/* fort */}
      <path d="M30 150V92h12v-8h10v8h12v-8h10v8h12v-8h10v8h12v-8h10v8h12V150" />
      <path d="M30 92h128M30 108h128" opacity=".6" />
      <path d="M78 150v-26a16 16 0 0 1 32 0v26" />
      <path d="M52 124v10M126 124v10" />
      {/* clock tower */}
      <path d="M200 150V84l12-22 12 22v66" />
      <circle cx="212" cy="102" r="8" />
      <path d="M212 97v5l4 3" />
      <path d="M212 62V48M207 52h10" />
      {/* river */}
      <path d="M0 164c30-8 60 8 90 0s60 8 90 0 60 8 90 0 60 8 90 0" />
      <path d="M0 178c30-8 60 8 90 0s60 8 90 0 60 8 90 0 60 8 90 0" opacity=".6" />
      <path d="M0 192c30-8 60 8 90 0s60 8 90 0 60 8 90 0 60 8 90 0" opacity=".35" />
    </svg>
  );
}

// Hero banner with the headline, the three main actions and the line-art card.
export function SuratHero({ t, copied, onAddAll, onCopy, onShare }) {
  return (
    <section id="top" className="relative bg-[#06142E] text-white overflow-hidden print:bg-white print:text-black">
      <div className="max-w-[1240px] mx-auto px-4 py-10 md:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#FFC928]/15 border border-[#FFC928]/50 text-[#FFC928] text-xs font-semibold px-3 py-1 rounded-full">
            <Compass className="w-3.5 h-3.5" aria-hidden="true" />
            {t('heroEyebrow')}
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">{t('heroTitle')}</h1>
          <p className="text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed">{t('heroDesc')}</p>
          <p className="text-[#FFC928] italic text-sm sm:text-base">{t('heroQuote')}</p>
          <div className="flex flex-wrap gap-2 text-xs font-semibold">
            <span className="bg-white/10 border border-white/20 px-3 py-1.5 rounded-full">{t('heroChip')}</span>
            <span className="bg-red-500/20 border border-red-300/40 text-red-100 px-3 py-1.5 rounded-full">{t('heroNote')}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 pt-1 print:hidden">
            <button type="button" onClick={onAddAll} className="inline-flex items-center gap-1.5 bg-[#FFC928] hover:bg-[#F2B912] text-[#06142E] font-bold text-xs sm:text-sm px-4 py-2.5 rounded-lg shadow transition">
              <PlusCircle className="w-4 h-4" aria-hidden="true" />
              {t('addAll')}
            </button>
            <button type="button" onClick={onCopy} className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 border border-white/25 font-semibold text-xs sm:text-sm px-3.5 py-2.5 rounded-lg transition">
              {copied ? <Check className="w-4 h-4 text-emerald-300" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
              {copied ? t('copied') : t('copy')}
            </button>
            <button type="button" onClick={onShare} className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 font-semibold text-xs sm:text-sm px-3.5 py-2.5 rounded-lg transition">
              <Share2 className="w-4 h-4" aria-hidden="true" />
              {t('share')}
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 print:hidden">
          <div className="bg-[#0D2147] border border-[#FFC928]/30 rounded-2xl p-4 shadow-lg">
            <div className="rounded-xl bg-[#06142E] border border-[#FFC928]/20 p-3">
              <LineArt />
            </div>
            <div className="mt-3 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[#FFC928] text-xs font-bold tracking-wider">{t('heroCardTitle')}</p>
                <p className="text-white/70 text-xs mt-0.5">{t('heroCoords')}</p>
              </div>
              <p className="text-white/70 text-xs shrink-0">{t('heroCardPlace')}</p>
            </div>
            <p className="mt-2 text-[11px] font-semibold text-[#FFC928] border-t border-white/10 pt-2">{t('heroCardBadge')}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// Sticky five-tab bar. The active tab follows the section that is on screen.
export function QuickTabs({ t, activeTab, onTab }) {
  return (
    <div className="bg-white border-b border-navy/10 sticky top-16 z-30 shadow-sm print:hidden">
      <nav className="max-w-[1240px] mx-auto px-4 py-2.5 flex items-center gap-2 overflow-x-auto" aria-label="Sections">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTab(tab.id)}
            aria-current={activeTab === tab.id ? 'true' : undefined}
            className={`whitespace-nowrap px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${
              activeTab === tab.id ? 'bg-navy-deep text-gold shadow-sm' : 'bg-cream text-navy-deep hover:bg-gold/25 border border-navy/10'
            }`}
          >
            {t(tab.key)}
          </button>
        ))}
      </nav>
    </div>
  );
}

// Heritage skyline: fort, gateway, sun temple, clock tower, temple spire, statue, domed mosque and stepwell.
export function SkylineBanner({ t }) {
  const bat = (x0, n, y, step = 18, w = 10) =>
    Array.from({ length: n }, (_, k) => <rect key={x0 + '-' + k} x={x0 + k * step} y={y} width={w} height="9" />);
  return (
    <section className="w-full bg-cream border-t border-navy/10 pt-10 overflow-hidden print:hidden" aria-label="Gujarat skyline">
      <div className="max-w-[1240px] mx-auto px-4 text-center mb-4">
        <p className="text-xs font-bold tracking-widest text-navy">{t('skylineKicker')}</p>
        <h2 className="text-2xl md:text-3xl font-bold text-navy-deep mt-1">{t('heroQuote')}</h2>
        <p className="text-sm text-slate-700 mt-1 max-w-2xl mx-auto">{t('skylineDesc')}</p>
      </div>
      <svg viewBox="0 0 1440 230" className="block w-full h-auto" role="img" aria-label="Gujarat skyline: fort, gateway, sun temple, clock tower, temple spire, statue, domed mosque and stepwell">
        {/* soft hills and sun */}
        <path d="M0 175 Q 240 120 480 165 T 960 150 T 1440 170 L1440 230 L0 230 Z" fill="#24478f" opacity="0.08" />
        <circle cx="830" cy="130" r="64" fill="#f28c1b" opacity="0.32" />
        <g fill="#0b2350">
          {/* fort wall with battlements and two round bastions */}
          <rect x="40" y="152" width="262" height="38" />
          {bat(46, 14, 143)}
          <rect x="28" y="124" width="34" height="66" rx="3" />
          <path d="M24 124 L45 100 L66 124 Z" />
          <rect x="282" y="124" width="34" height="66" rx="3" />
          <path d="M278 124 L299 100 L320 124 Z" />
          {/* gateway arch */}
          <path fillRule="evenodd" d="M345 190 V118 H445 V190 Z M376 190 V158 a19 19 0 0 1 38 0 V190 Z" />
          <rect x="352" y="104" width="10" height="14" />
          <rect x="428" y="104" width="10" height="14" />
          <path d="M349 104 h18 l-9 -14 Z M425 104 h18 l-9 -14 Z" />
          {/* stepped sun temple */}
          <rect x="482" y="172" width="150" height="18" />
          <rect x="494" y="160" width="126" height="12" />
          <rect x="510" y="149" width="94" height="11" />
          <rect x="526" y="139" width="62" height="10" />
          <rect x="541" y="130" width="32" height="9" />
          <rect x="551" y="120" width="12" height="10" />
          {/* clock tower */}
          <rect x="676" y="104" width="30" height="86" />
          <path d="M672 104 H710 L691 74 Z" />
          <rect x="689" y="58" width="4" height="18" />
          {/* temple spire with flag */}
          <path d="M770 190 C 776 148 806 106 830 66 C 854 106 884 148 890 190 Z" />
          <rect x="756" y="168" width="148" height="22" />
          <path d="M796 168 C 798 150 812 130 822 118 C 832 130 846 150 848 168 Z" opacity="0" />
          <rect x="828.5" y="30" width="3" height="38" />
          <path d="M831 32 h26 l-8 8 l8 8 h-26 Z" />
          {/* statue of unity */}
          <rect x="968" y="176" width="72" height="14" />
          <path d="M994 176 L988 108 L982 86 L992 80 L1000 62 L1010 62 L1018 80 L1028 86 L1022 108 L1016 176 Z" />
          <circle cx="1005" cy="54" r="8" />
          {/* domed mosque with two minarets */}
          <rect x="1090" y="168" width="108" height="22" />
          <path d="M1108 168 a36 36 0 0 1 72 0 Z" />
          <rect x="1143" y="118" width="3" height="14" />
          <rect x="1078" y="108" width="12" height="82" />
          <rect x="1198" y="108" width="12" height="82" />
          <path d="M1076 108 h16 a8 8 0 0 0 -16 0 Z M1196 108 h16 a8 8 0 0 0 -16 0 Z" />
          {/* stepwell */}
          <path d="M1250 190 V146 H1274 V156 H1292 V166 H1310 V176 H1342 V166 H1360 V156 H1378 V146 H1402 V190 Z" />
        </g>
        {/* small cream details */}
        <g fill="none" stroke="#fdf1dc" strokeWidth="1.5" opacity="0.8">
          <circle cx="691" cy="124" r="8" />
          <path d="M691 119v5l3 2" />
          <path d="M800 172 H860 M808 158 H852 M816 144 H844 M822 130 H838" />
        </g>
        <rect x="0" y="188" width="1440" height="3" fill="#f28c1b" />
        <rect x="0" y="191" width="1440" height="39" fill="#0b2350" />
      </svg>
    </section>
  );
}

export function SuratFooter({ t, onJump }) {
  const jumps = [['day-1', 'jump1'], ['day-2', 'jump2'], ['day-3', 'jump3'], ['food-shopping', 'jump4']];
  return (
    <footer className="bg-navy-deep text-white/80 py-8 border-t border-gold/20 print:bg-white print:text-black">
      <div className="max-w-[1240px] mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
        <div>
          <p className="font-bold text-white text-sm print:text-black">{t('footerTitle')}</p>
          <p className="mt-1">{t('footerDesc')}</p>
          <p className="mt-3 text-white/60 print:text-black">{t('emergency')}</p>
        </div>
        <div className="print:hidden">
          <p className="font-bold text-gold tracking-wider">{t('jumpsTitle')}</p>
          <ul className="mt-2 space-y-1.5">
            {jumps.map(([id, key]) => (
              <li key={id}>
                <button type="button" onClick={() => onJump(id)} className="hover:text-gold text-left">• {t(key)}</button>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-bold text-gold tracking-wider print:text-black">{t('verifyTitle')}</p>
          <p className="mt-2">{t('verifyText')}</p>
        </div>
      </div>
      <p className="max-w-[1240px] mx-auto px-4 mt-6 text-[11px] text-white/50 print:text-black">{t('copyright')}</p>
    </footer>
  );
}
