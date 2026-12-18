// Pure helpers for the Surat Explorer page (no React). Easy to test.
import { RATES, DAY_STOPS } from '../data/suratData';

const enc = encodeURIComponent;

/** Rupees in Indian digit grouping, e.g. 4810 -> "₹4,810". */
export const inr = (n) => '₹' + Math.round(Number(n) || 0).toLocaleString('en-IN');

const clean = (s) => (s || '').trim();

/** Google Maps directions to one stop. The origin is the visitor's own starting point. */
export function singleStopUrl(query, start) {
  const o = clean(start);
  return 'https://www.google.com/maps/dir/?api=1' + (o ? '&origin=' + enc(o) : '') + '&destination=' + enc(query) + '&travelmode=driving';
}

/** One Google Maps route through a list of stops. With no starting point, the first stop is the origin. */
export function routeUrl(stops, start) {
  if (!stops || !stops.length) return '';
  const o = clean(start);
  const origin = o ? o : stops[0].mapQuery;
  const via = o ? stops.slice(0, -1) : stops.slice(1, -1);
  const destination = stops[stops.length - 1].mapQuery;
  return (
    'https://www.google.com/maps/dir/?api=1&origin=' + enc(origin) +
    '&destination=' + enc(destination) +
    (via.length ? '&waypoints=' + via.map((s) => enc(s.mapQuery)).join('|') : '') +
    '&travelmode=driving'
  );
}

/** The "complete route": the first 5 stops of Day 1 and the first 4 stops of Day 2 (9 stops). */
export const completeRouteStops = () => [...DAY_STOPS[1].slice(0, 5), ...DAY_STOPS[2].slice(0, 4)];
export const completeRouteUrl = (start) => routeUrl(completeRouteStops(), start);

/** Google Maps search for hotels near the visitor's starting point (or Surat). */
export const staySearchUrl = (start) =>
  'https://www.google.com/maps/search/?api=1&query=' + enc('hotels near ' + (clean(start) || 'Surat, Gujarat'));

export const mapsSearchUrl = (q) => 'https://www.google.com/maps/search/?api=1&query=' + enc(q);

const num = (x) => Math.max(0, Number(x) || 0);

/**
 * Budget. Tickets use the official SMC rates in RATES. Food, local transport and shopping are only
 * what the visitor types in. Shopping is for the whole trip.
 */
export function calcBudget(b) {
  const adults = Math.max(1, Math.floor(num(b.adults)));
  const children = Math.floor(num(b.children));
  const days = Math.max(1, Math.floor(num(b.days)));
  const t = b.tickets || {};
  const tickets =
    (t.fort ? adults * RATES.fort.adult + children * RATES.fort.child : 0) +
    (t.sci ? adults * RATES.sci.adult + children * RATES.sci.child : 0) +
    (t.khoj ? adults * RATES.khoj.adult + children * RATES.khoj.child : 0) +
    (t.pop ? children * RATES.pop.child : 0);
  const people = adults + children;
  const food = people * num(b.meal) * days;
  const transport = num(b.transport) * days;
  const shopping = num(b.shopping);
  const total = tickets + food + transport + shopping;
  return {
    people, days,
    fort: t.fort ? adults * RATES.fort.adult + children * RATES.fort.child : 0,
    sci: t.sci ? adults * RATES.sci.adult + children * RATES.sci.child : 0,
    khoj: t.khoj ? adults * RATES.khoj.adult + children * RATES.khoj.child : 0,
    pop: t.pop ? children * RATES.pop.child : 0,
    tickets, food, transport, shopping, total,
    perPerson: Math.round(total / people),
  };
}
