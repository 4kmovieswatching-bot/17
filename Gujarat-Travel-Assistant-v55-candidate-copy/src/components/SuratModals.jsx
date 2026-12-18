'use client';

import { useEffect } from 'react';
import { X, Trash2 } from 'lucide-react';
import { FOOD_ITEMS, ALL_STOPS } from '../data/suratData';
import { mapsSearchUrl } from '../lib/suratHelpers';

function Modal({ title, onClose, closeLabel, children }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 print:hidden" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()} className="bg-white border border-navy/10 rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-5 shadow-2xl">
        <div className="flex items-center justify-between border-b border-navy/10 pb-3">
          <h3 className="text-lg font-bold text-navy-deep">{title}</h3>
          <button type="button" onClick={onClose} aria-label={closeLabel} className="p-1.5 rounded-lg hover:bg-cream">
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function FoodFinderModal({ lang, t, filter, setFilter, onClose }) {
  const gu = lang === 'gu';
  const pill = (active) => `px-3 py-1 rounded-full text-xs font-semibold ${active ? 'bg-navy-deep text-gold' : 'bg-cream border border-navy/10 text-navy-deep'}`;
  return (
    <Modal title={t('foodFinderTitle')} onClose={onClose} closeLabel={t('close')}>
      <div className="flex flex-wrap gap-1.5 my-3">
        <button type="button" onClick={() => setFilter('all')} className={pill(filter === 'all')}>{t('all')}</button>
        {FOOD_ITEMS.map((i) => (
          <button key={i.id} type="button" onClick={() => setFilter(i.id)} className={pill(filter === i.id)}>{gu ? i.nameGu : i.name}</button>
        ))}
      </div>
      <div className="space-y-3 mt-3">
        {FOOD_ITEMS.filter((i) => filter === 'all' || i.id === filter).map((i) => (
          <div key={i.id} className="p-3 rounded-xl bg-cream border border-navy/10 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h4 className="font-bold text-navy-deep text-sm">{i.name} ({i.nameGu})</h4>
              <p className="text-xs text-slate-600 mt-0.5">{gu ? i.descriptionGu : i.description}</p>
            </div>
            <a href={mapsSearchUrl(i.name + ' Surat Gujarat')} target="_blank" rel="noopener noreferrer" className="shrink-0 bg-navy-deep hover:bg-navy-light text-white text-xs font-semibold px-3 py-1.5 rounded-lg">
              {t('findOnMaps')}
            </a>
          </div>
        ))}
      </div>
    </Modal>
  );
}

export function MyTripModal({ lang, t, savedIds, onRemove, onClear, onClose }) {
  const gu = lang === 'gu';
  const items = ALL_STOPS.filter((s) => savedIds.includes(s.id));
  return (
    <Modal title={`${t('myTripModalTitle')} (${savedIds.length})`} onClose={onClose} closeLabel={t('close')}>
      {items.length === 0 ? (
        <p className="text-sm text-slate-600 py-6 text-center">{t('noSaved')}</p>
      ) : (
        <ul className="space-y-2.5 my-4">
          {items.map((s) => (
            <li key={s.id} className="flex items-center justify-between p-2.5 rounded-lg bg-cream border border-navy/10 text-xs">
              <div className="min-w-0">
                <span className="font-bold text-navy-deep block">{gu ? s.nameGu : s.name}</span>
                <span className="text-slate-500">{t('day')} {s.day}</span>
              </div>
              <button type="button" onClick={() => onRemove(s.id)} aria-label={t('remove') + ': ' + s.name} className="text-red-600 p-1.5">
                <Trash2 className="w-4 h-4" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="flex items-center justify-between pt-3 border-t border-navy/10">
        <button type="button" onClick={onClear} className="text-xs text-red-600 font-semibold">{t('clearAll')}</button>
        <button type="button" onClick={onClose} className="bg-navy-deep text-white text-xs font-bold px-4 py-2 rounded-lg">{t('done')}</button>
      </div>
    </Modal>
  );
}
