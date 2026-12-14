/* ================= TNR Famille · les écrans =================
   Accueil, compte, questionnaire, puis 4 onglets : Aujourd'hui, Séances, Repas, Progrès.
   La séance en direct, le minuteur, la flamme de fin et le tutoriel sont dans fam-live.js. */
'use strict';
const A = document.getElementById('app');
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const RM = matchMedia('(prefers-reduced-motion: reduce)');
const buzz = p => { try { navigator.vibrate?.(p); } catch (e) {} };
// Icônes Iconsax, style « Linear » (licence MIT). Flamme, feuille, graine, fusée, coche et croix : dessins maison au même trait.
const ICON = {
  text: '<path d="M2.67 7.17V5.35c0-1.15.93-2.07 2.07-2.07h14.52c1.15 0 2.07.93 2.07 2.07v1.82M12 20.72V4.11M8.06 20.72h7.88"/>',
  bell: '<path d="M12.02 2.91c-3.31 0-6 2.69-6 6v2.89c0 .61-.26 1.54-.57 2.06L4.3 15.77c-.71 1.18-.22 2.49 1.08 2.93 4.31 1.44 8.96 1.44 13.27 0 1.21-.4 1.74-1.83 1.08-2.93l-1.15-1.91c-.3-.52-.56-1.45-.56-2.06V8.91c0-3.3-2.7-6-6-6Z"/><path d="M13.87 3.2a6.754 6.754 0 0 0-3.7 0c.29-.74 1.01-1.26 1.85-1.26.84 0 1.56.52 1.85 1.26Z"/><path d="M15.02 19.06c0 1.65-1.35 3-3 3-.82 0-1.58-.34-2.12-.88a3.01 3.01 0 0 1-.88-2.12"/>',
  colors: '<path d="M14 16c0 1.77-.77 3.37-2 4.46A5.93 5.93 0 0 1 8 22c-3.31 0-6-2.69-6-6 0-2.76 1.88-5.1 4.42-5.79a6.02 6.02 0 0 0 4 3.58c.5.14 1.03.21 1.58.21s1.08-.07 1.58-.21c.27.68.42 1.43.42 2.21z"/><path d="M18 8a6 6 0 0 1-4.42 5.79c-.5.14-1.03.21-1.58.21s-1.08-.07-1.58-.21A6 6 0 0 1 6 8c0-3.31 2.69-6 6-6s6 2.69 6 6z"/><path d="M22 16c0 3.31-2.69 6-6 6a5.93 5.93 0 0 1-4-1.54c1.23-1.09 2-2.69 2-4.46 0-.78-.15-1.53-.42-2.21 1.83-.5 3.31-1.84 4-3.58C20.12 10.9 22 13.24 22 16z"/>',
  sun: '<path d="M12 18.5a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13Z"/><path d="m19.14 19.14-.13-.13m0-14.02.13-.13-.13.13ZM4.86 19.14l.13-.13-.13.13ZM12 2.08V2v.08ZM12 22v-.08.08ZM2.08 12H2h.08ZM22 12h-.08.08ZM4.99 4.99l-.13-.13.13.13Z"/>',
  dumb: '<path d="M17.18 18c2.4 0 3-1.35 3-3V9c0-1.65-.6-3-3-3s-3 1.35-3 3v6c0 1.65.6 3 3 3ZM6.82 18c-2.4 0-3-1.35-3-3V9c0-1.65.6-3 3-3s3 1.35 3 3v6c0 1.65-.6 3-3 3ZM9.82 12h4.36M22.5 14.5v-5M1.5 14.5v-5"/>',
  bowl: '<path d="M18.97 22h-14c-3 0-3-1.35-3-3v-1c0-.55.45-1 1-1h18c.55 0 1 .45 1 1v1c0 1.65 0 3-3 3ZM20.72 13v4H3.27v-4a8.001 8.001 0 0 1 8-8h1.45c.58 0 1.15.06 1.69.18 3.61.78 6.31 3.98 6.31 7.82Z"/><path d="M14.5 4.5c0 .24-.03.46-.09.68-.54-.12-1.11-.18-1.69-.18h-1.45c-.58 0-1.14.06-1.68.18-.06-.22-.09-.44-.09-.68a2.5 2.5 0 0 1 5 0ZM15 11H9"/>',
  chart: '<path d="M3 22h18M5.6 8.38H4c-.55 0-1 .45-1 1V18c0 .55.45 1 1 1h1.6c.55 0 1-.45 1-1V9.38c0-.55-.45-1-1-1ZM12.8 5.19h-1.6c-.55 0-1 .45-1 1V18c0 .55.45 1 1 1h1.6c.55 0 1-.45 1-1V6.19c0-.55-.45-1-1-1ZM20 2h-1.6c-.55 0-1 .45-1 1v15c0 .55.45 1 1 1H20c.55 0 1-.45 1-1V3c0-.55-.45-1-1-1Z"/>',
  user: '<path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM20.59 22c0-3.87-3.85-7-8.59-7s-8.59 3.13-8.59 7"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  plus: '<path d="M6 12h12M12 18V6"/>',
  minus: '<path d="M6 12h12"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  chevR: '<path stroke-miterlimit="10" d="M8.91 19.92l6.52-6.52c.77-.77.77-2.03 0-2.8L8.91 4.08"/>',
  chevL: '<path stroke-miterlimit="10" d="M15 19.92L8.48 13.4c-.77-.77-.77-2.03 0-2.8L15 4.08"/>',
  chevD: '<path stroke-miterlimit="10" d="M19.92 8.95l-6.52 6.52c-.77.77-2.03.77-2.8 0L4.08 8.95"/>',
  chevU: '<path stroke-miterlimit="10" d="M19.92 15.05L13.4 8.53c-.77-.77-2.03-.77-2.8 0l-6.52 6.52"/>',
  // Les icônes du bas Aujourd'hui, Séances, Repas : celles de la toute première TNR Famille (Oscar les préfère).
  sun0: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  dumb0: '<path d="M6.5 7v10M3.5 9.5v5M17.5 7v10M20.5 9.5v5M6.5 12h11"/>',
  bowl0: '<path d="M3 11h18a9 7 0 0 1-18 0z"/><path d="M9 7.5c0-1.6 1-2.4 2-3M13 7.5c0-1.6 1-2.4 2-3"/>',
  tday: '<rect x="3" y="4.5" width="18" height="16.5" rx="4"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/><rect x="12.6" y="12.8" width="4.6" height="4.6" rx="1.3" fill="currentColor" stroke="none"/>',
  gym: '<path d="M8 12h8M2.5 10v4M21.5 10v4"/><rect x="4.5" y="6.5" width="3.5" height="11" rx="1.4"/><rect x="16" y="6.5" width="3.5" height="11" rx="1.4"/>',
  plate: '<circle cx="12.2" cy="12" r="5.2"/><path d="M2.8 3v4.4a1.6 1.6 0 0 0 3.2 0V3M4.4 3v18M21.2 21V3c-1.8.9-2.6 3.3-2.6 7v2.8h2.6"/>',
  home: '<path d="m9.02 2.84-5.39 4.2C2.73 7.74 2 9.23 2 10.36v7.41c0 2.32 1.89 4.22 4.21 4.22h11.58c2.32 0 4.21-1.9 4.21-4.21V10.5c0-1.21-.81-2.76-1.8-3.45l-6.18-4.33c-1.4-.98-3.65-.93-5 .12ZM12 17.99v-3"/>',
  play: '<path d="M4 12V8.44c0-4.42 3.13-6.23 6.96-4.02l3.09 1.78 3.09 1.78c3.83 2.21 3.83 5.83 0 8.04l-3.09 1.78-3.09 1.78C7.13 21.79 4 19.98 4 15.56V12Z" stroke-miterlimit="10"/>',
  timer: '<path d="M20.75 13.25c0 4.83-3.92 8.75-8.75 8.75s-8.75-3.92-8.75-8.75S7.17 4.5 12 4.5s8.75 3.92 8.75 8.75ZM12 8v5"/><path d="M9 2h6" stroke-miterlimit="10"/>',
  cycle: '<path d="M20 11a8 8 0 0 0-14.6-4.5M4 4v3h3M4 13a8 8 0 0 0 14.6 4.5M20 20v-3h-3"/>',
  swap: '<path stroke-miterlimit="10" d="M20.5 14.99l-5.01 5.02M3.5 14.99h17M3.5 9.01l5.01-5.02M20.5 9.01h-17"/>',
  info: '<path d="M12 22c5.5 0 10-4.5 10-10S17.5 2 12 2 2 6.5 2 12s4.5 10 10 10ZM12 11v5"/><path d="M11.995 8h.009" stroke-width="2"/>',
  flame: '<path d="M12 21.5a6.5 6.5 0 0 0 6.5-6.5c0-4.5-4-6.5-4.5-11-3 2-6 5.5-6 9.5-1-.6-1.6-1.6-1.8-2.8-1 1.4-1.7 2.8-1.7 4.3a6.5 6.5 0 0 0 7.5 6.5z"/>',
  trophy: '<path d="M12.15 16.5v2.1"/><path d="M7.15 22h10v-1c0-1.1-.9-2-2-2h-6c-1.1 0-2 .9-2 2v1Z" stroke-miterlimit="10"/><path d="M6.15 22h12M12 16c-3.87 0-7-3.13-7-7V6c0-2.21 1.79-4 4-4h6c2.21 0 4 1.79 4 4v3c0 3.87-3.13 7-7 7Z"/><path d="M5.47 11.65c-.75-.24-1.41-.68-1.93-1.2-.9-1-1.5-2.2-1.5-3.6s1.1-2.5 2.5-2.5h.65c-.2.46-.3.97-.3 1.5v3c0 1 .21 1.94.58 2.8ZM18.53 11.65c.75-.24 1.41-.68 1.93-1.2.9-1 1.5-2.2 1.5-3.6s-1.1-2.5-2.5-2.5h-.65c.2.46.3.97.3 1.5v3c0 1-.21 1.94-.58 2.8Z"/>',
  drop: '<path d="M12.61 2.21a.991.991 0 0 0-1.22 0C9.49 3.66 3.88 8.39 3.91 13.9c0 4.46 3.63 8.1 8.1 8.1s8.1-3.63 8.1-8.09c.01-5.43-5.61-10.24-7.5-11.7Z" stroke-miterlimit="10"/>',
  moon: '<path d="M2.03 12.42c.36 5.15 4.73 9.34 9.96 9.57 3.69.16 6.99-1.56 8.97-4.27.82-1.11.38-1.85-.99-1.6-.67.12-1.36.17-2.08.14C13 16.06 9 11.97 8.98 7.14c-.01-1.3.26-2.53.75-3.65.54-1.24-.11-1.83-1.36-1.3C4.41 3.86 1.7 7.85 2.03 12.42Z"/>',
  clock: '<path d="M22 12c0 5.52-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2s10 4.48 10 10Z"/><path d="m15.71 15.18-3.1-1.85c-.54-.32-.98-1.09-.98-1.72v-4.1"/>',
  edit: '<path d="m13.26 3.6-8.21 8.69c-.31.33-.61.98-.67 1.43l-.37 3.24c-.13 1.17.71 1.97 1.87 1.77l3.22-.55c.45-.08 1.08-.41 1.39-.75l8.21-8.69c1.42-1.5 2.06-3.21-.15-5.3-2.2-2.07-3.87-1.34-5.29.16Z" stroke-miterlimit="10"/><path d="M11.89 5.05a6.126 6.126 0 0 0 5.45 5.15M3 22h18" stroke-miterlimit="10"/>',
  cal: '<path d="M8 2v3M16 2v3M3.5 9.09h17M21 8.5V17c0 3-1.5 5-5 5H8c-3.5 0-5-2-5-5V8.5c0-3 1.5-5 5-5h8c3.5 0 5 2 5 5Z" stroke-miterlimit="10"/><path d="M15.695 13.7h.009M15.695 16.7h.009M11.995 13.7h.01M11.995 16.7h.01M8.294 13.7h.01M8.294 16.7h.01"/>',
  msg: '<path d="M8.5 19H8c-4 0-6-1-6-6V8c0-4 2-6 6-6h8c4 0 6 2 6 6v5c0 4-2 6-6 6h-.5c-.31 0-.61.15-.8.4l-1.5 2c-.66.88-1.74.88-2.4 0l-1.5-2c-.16-.22-.53-.4-.8-.4Z" stroke-miterlimit="10"/><path d="M15.996 11h.01M11.995 11h.01M7.995 11h.008"/>',
  bolt: '<path d="M6.09 13.28h3.09v7.2c0 1.68.91 2.02 2.02.76l7.57-8.6c.93-1.05.54-1.92-.87-1.92h-3.09v-7.2c0-1.68-.91-2.02-2.02-.76l-7.57 8.6c-.92 1.06-.53 1.92.87 1.92Z" stroke-miterlimit="10"/>',
  leaf: '<path d="M5 19.5C5 11 10.5 5 20 4.5c0 9-5.5 15-14 15zM5 19.5l7.5-7.5"/>',
  heart: '<path d="M12.62 20.81c-.34.12-.9.12-1.24 0C8.48 19.82 2 15.69 2 8.69 2 5.6 4.49 3.1 7.56 3.1c1.82 0 3.43.88 4.44 2.24a5.53 5.53 0 0 1 4.44-2.24C19.51 3.1 22 5.6 22 8.69c0 7-6.48 11.13-9.38 12.12Z"/>',
  spark: '<path d="m17.29 4.14-.07 3.79c-.01.52.32 1.21.74 1.52l2.48 1.88c1.59 1.2 1.33 2.67-.57 3.27l-3.23 1.01c-.54.17-1.11.76-1.25 1.31l-.77 2.94c-.61 2.32-2.13 2.55-3.39.51l-1.76-2.85c-.32-.52-1.08-.91-1.68-.88l-3.34.17c-2.39.12-3.07-1.26-1.51-3.08l1.98-2.3c.37-.43.54-1.23.37-1.77L4.28 6.43c-.59-1.9.47-2.95 2.36-2.33l2.95.97c.5.16 1.25.05 1.67-.26l3.08-2.22c1.66-1.2 2.99-.5 2.95 1.55ZM21.91 22l-3.03-3.03"/>',
  logout: '<path stroke-miterlimit="10" d="M17.44 14.62L20 12.06 17.44 9.5M9.76 12.06h10.17M11.76 20c-4.42 0-8-3-8-8s3.58-8 8-8"/>',
  trash: '<path d="M21 5.98c-3.33-.33-6.68-.5-10.02-.5-1.98 0-3.96.1-5.94.3L3 5.98M8.5 4.97l.22-1.31C8.88 2.71 9 2 10.69 2h2.62c1.69 0 1.82.75 1.97 1.67l.22 1.3M18.85 9.14l-.65 10.07C18.09 20.78 18 22 15.21 22H8.79C6 22 5.91 20.78 5.8 19.21L5.15 9.14M10.33 16.5h3.33M9.5 12.5h5"/>',
  arrow: '<path stroke-miterlimit="10" d="M14.43 5.93L20.5 12l-6.07 6.07M3.5 12h16.83"/>',
  eye: '<path d="M15.58 12c0 1.98-1.6 3.58-3.58 3.58S8.42 13.98 8.42 12s1.6-3.58 3.58-3.58 3.58 1.6 3.58 3.58Z"/><path d="M12 20.27c3.53 0 6.82-2.08 9.11-5.68.9-1.41.9-3.78 0-5.19-2.29-3.6-5.58-5.68-9.11-5.68-3.53 0-6.82 2.08-9.11 5.68-.9 1.41-.9 3.78 0 5.19 2.29 3.6 5.58 5.68 9.11 5.68Z"/>',
  sad: '<circle cx="12" cy="12" r="9"/><path d="M8.5 16.2c2-1.8 5-1.8 7 0M9 9.8v.4M15 9.8v.4"/>',
  mid: '<circle cx="12" cy="12" r="9"/><path d="M8.5 15h7M9 9.8v.4M15 9.8v.4"/>',
  happy: '<circle cx="12" cy="12" r="9"/><path d="M8.3 13.8c2 2.4 5.4 2.4 7.4 0M9 9.8v.4M15 9.8v.4"/>',
  book: '<path d="M22 16.74V4.67c0-1.2-.98-2.09-2.17-1.99h-.06c-2.1.18-5.29 1.25-7.07 2.37l-.17.11c-.29.18-.77.18-1.06 0l-.25-.15C9.44 3.9 6.26 2.84 4.16 2.67 2.97 2.57 2 3.47 2 4.66v12.08c0 .96.78 1.86 1.74 1.98l.29.04c2.17.29 5.52 1.39 7.44 2.44l.04.02c.27.15.7.15.96 0 1.92-1.06 5.28-2.17 7.46-2.46l.33-.04c.96-.12 1.74-1.02 1.74-1.98ZM12 5.49v15M7.75 8.49H5.5M8.5 11.49h-3"/>',
  send: '<path d="m7.4 6.32 8.49-2.83c3.81-1.27 5.88.81 4.62 4.62l-2.83 8.49c-1.9 5.71-5.02 5.71-6.92 0l-.84-2.52-2.52-.84c-5.71-1.9-5.71-5.01 0-6.92ZM10.11 13.65l3.58-3.59"/>',
  share: '<path d="M16.96 6.17c2 1.39 3.38 3.6 3.66 6.15M3.49 12.37a8.601 8.601 0 0 1 3.6-6.15M8.19 20.94c1.16.59 2.48.92 3.87.92 1.34 0 2.6-.3 3.73-.85M12.06 7.7a2.78 2.78 0 1 0 0-5.56 2.78 2.78 0 0 0 0 5.56ZM4.83 19.92a2.78 2.78 0 1 0 0-5.56 2.78 2.78 0 0 0 0 5.56ZM19.17 19.92a2.78 2.78 0 1 0 0-5.56 2.78 2.78 0 0 0 0 5.56Z"/>',
  addsq: '<path d="M8 12h8M12 16V8M9 22h6c5 0 7-2 7-7V9c0-5-2-7-7-7H9C4 2 2 4 2 9v6c0 5 2 7 7 7Z"/>',
  dots: '<path d="M5 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2ZM19 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2ZM12 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2Z"/>',
  phone: '<path d="M17 6v10c0 4-1 5-5 5H6c-4 0-5-1-5-5V6c0-4 1-5 5-5h6c4 0 5 1 5 5ZM11 4.5H7"/><path d="M9 18.1A1.55 1.55 0 1 0 9 15a1.55 1.55 0 0 0 0 3.1Z"/>',
  down: '<path stroke-miterlimit="10" d="M9.32 11.68l2.56 2.56 2.56-2.56M11.88 4v10.17"/><path stroke-miterlimit="10" d="M20 12.18c0 4.42-3 8-8 8s-8-3.58-8-8"/>',
  copy: '<path d="M16 12.9v4.2c0 3.5-1.4 4.9-4.9 4.9H6.9C3.4 22 2 20.6 2 17.1v-4.2C2 9.4 3.4 8 6.9 8h4.2c3.5 0 4.9 1.4 4.9 4.9z"/><path d="M22 6.9v4.2c0 3.5-1.4 4.9-4.9 4.9H16v-3.1C16 9.4 14.6 8 11.1 8H8V6.9C8 3.4 9.4 2 12.9 2h4.2C20.6 2 22 3.4 22 6.9z"/>',
  list: '<path d="M11 19.5h10M11 12.5h10M11 5.5h10M3 5.5l1 1 3-3M3 12.5l1 1 3-3M3 19.5l1 1 3-3"/>',
  up: '<path stroke-miterlimit="10" d="M19.92 15.05L13.4 8.53c-.77-.77-2.03-.77-2.8 0l-6.52 6.52"/>',
  pin: '<path d="M12 13.43a3.12 3.12 0 1 0 0-6.24 3.12 3.12 0 0 0 0 6.24Z"/><path d="M3.62 8.49c1.97-8.66 14.8-8.65 16.76.01 1.15 5.08-2.01 9.38-4.78 12.04a5.193 5.193 0 0 1-7.21 0c-2.76-2.66-5.92-6.97-4.77-12.05Z"/>',
  wind: '<path d="M2 15h16.5c1.93 0 3.5 1.57 3.5 3.5S20.43 22 18.5 22 15 20.43 15 18.5V18M2 12h16.5c1.92 0 3.5-1.57 3.5-3.5C22 6.58 20.42 5 18.5 5A3.51 3.51 0 0 0 15 8.5V9" stroke-miterlimit="10"/><path d="M2 9h7.31a2.69 2.69 0 1 0-2.69-2.69v.38" stroke-miterlimit="10"/>',
  shield: '<path d="M10.49 2.23 5.5 4.11c-1.15.43-2.09 1.79-2.09 3.01v7.43c0 1.18.78 2.73 1.73 3.44l4.3 3.21c1.41 1.06 3.73 1.06 5.14 0l4.3-3.21c.95-.71 1.73-2.26 1.73-3.44V7.12c0-1.23-.94-2.59-2.09-3.02l-4.99-1.87c-.85-.31-2.21-.31-3.04 0Z"/><path d="m9.05 11.87 1.61 1.61 4.3-4.3"/>',
  search: '<path d="M11.5 21a9.5 9.5 0 1 0 0-19 9.5 9.5 0 0 0 0 19ZM22 22l-2-2"/>',
  scan: '<path d="M2 9V6.5C2 4.01 4.01 2 6.5 2H9M15 2h2.5C19.99 2 22 4.01 22 6.5V9M22 16v1.5c0 2.49-2.01 4.5-4.5 4.5H16M9 22H6.5C4.01 22 2 19.99 2 17.5V15M10.5 7v2c0 1-.5 1.5-1.5 1.5H7c-1 0-1.5-.5-1.5-1.5V7C5.5 6 6 5.5 7 5.5h2c1 0 1.5.5 1.5 1.5ZM18.5 7v2c0 1-.5 1.5-1.5 1.5h-2c-1 0-1.5-.5-1.5-1.5V7c0-1 .5-1.5 1.5-1.5h2c1 0 1.5.5 1.5 1.5ZM10.5 15v2c0 1-.5 1.5-1.5 1.5H7c-1 0-1.5-.5-1.5-1.5v-2c0-1 .5-1.5 1.5-1.5h2c1 0 1.5.5 1.5 1.5ZM18.5 15v2c0 1-.5 1.5-1.5 1.5h-2c-1 0-1.5-.5-1.5-1.5v-2c0-1 .5-1.5 1.5-1.5h2c1 0 1.5.5 1.5 1.5Z"/>',
  seed: '<path d="M12 21v-8.5M12 12.5C12 8.5 9 6 4.5 6c0 4.2 3 6.5 7.5 6.5zM12 10.5c0-3.6 2.6-6 7.5-6 0 4.2-2.7 6-7.5 6z"/>',
  medal: '<path d="M12 15c3.728 0 6.75-2.91 6.75-6.5S15.728 2 12 2 5.25 4.91 5.25 8.5 8.272 15 12 15Z"/><path d="m7.52 13.52-.01 7.38c0 .9.63 1.34 1.41.97l2.68-1.27c.22-.11.59-.11.81 0l2.69 1.27c.77.36 1.41-.07 1.41-.97v-7.56"/>',
  crown: '<path d="M16.7 18.98H7.3c-.42 0-.89-.33-1.03-.73L2.13 6.67c-.59-1.66.1-2.17 1.52-1.15l3.9 2.79c.65.45 1.39.22 1.67-.51l1.76-4.69c.56-1.5 1.49-1.5 2.05 0l1.76 4.69c.28.73 1.02.96 1.66.51l3.66-2.61c1.56-1.12 2.31-.55 1.67 1.26l-4.04 11.31c-.15.38-.62.71-1.04.71ZM6.5 22h11M9.5 14h5"/>',
  rocket: '<path d="M12 2.8c3.4 2.3 4.6 6 4 10.2l-2 2.5h-4l-2-2.5c-.6-4.2.6-7.9 4-10.2z"/><path d="M8 13l-2.8 2.2.8 3.6 3-2.2M16 13l2.8 2.2-.8 3.6-3-2.2"/><circle cx="12" cy="9" r="1.6"/>',
  star: '<path d="m13.73 3.51 1.76 3.52c.24.49.88.96 1.42 1.05l3.19.53c2.04.34 2.52 1.82 1.05 3.28l-2.48 2.48c-.42.42-.65 1.23-.52 1.81l.71 3.07c.56 2.43-.73 3.37-2.88 2.1l-2.99-1.77c-.54-.32-1.43-.32-1.98 0l-2.99 1.77c-2.14 1.27-3.44.32-2.88-2.1l.71-3.07c.13-.58-.1-1.39-.52-1.81l-2.48-2.48c-1.46-1.46-.99-2.94 1.05-3.28l3.19-.53c.53-.09 1.17-.56 1.41-1.05l1.76-3.52c.96-1.91 2.52-1.91 3.47 0Z"/>',
  scale: '<path d="M10 22h4c5 0 7-2 7-7V9c0-5-2-7-7-7h-4C5 2 3 4 3 9v6c0 5 2 7 7 7Z"/><path d="M17.25 8.29a7.905 7.905 0 0 0-10.5 0l2.18 3.5a4.613 4.613 0 0 1 6.14 0l2.18-3.5Z"/>'
};
const ic = (n, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${ICON[n] || ''}</svg>`;
const UI = {screen: '', tab: 'today', anim: true, ver: null, verFor: null, foodDay: null, weekOff: 0, force: false, q: null};
const PREF = Object.assign({theme: 'auto', big: false}, (() => { try { return JSON.parse(localStorage.getItem('fam:prefs') || '{}'); } catch (e) { return {}; } })());
const savePref = () => { localStorage.setItem('fam:prefs', JSON.stringify(PREF)); applyPrefs(); };
function applyPrefs() {
  const r = document.documentElement;
  if (PREF.theme === 'auto') r.removeAttribute('data-theme'); else r.dataset.theme = PREF.theme;
  r.toggleAttribute('data-big', !!PREF.big); setBar();
}
const isDark = () => PREF.theme === 'dark' || (PREF.theme === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
const setBar = c => $('meta[name=theme-color]')?.setAttribute('content', c || (UI.screen === 'welcome' ? '#0B1733' : isDark() ? '#060B1A' : '#F2F3F7'));

// ---------- Petits messages ----------
let toastT;
function toast(msg, ms = 2600) {
  let t = $('.toast'); if (!t) { t = el('div', 'toast'); t.setAttribute('role', 'status'); document.body.append(t); }
  const end = Date.now() + ms; t.textContent = msg; t.classList.remove('act'); requestAnimationFrame(() => { if (Date.now() < end) t.classList.add('on'); });   // jamais coincé à l'écran
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), ms);
}

// ---------- Couches (feuilles, séance) et bouton « retour » du téléphone ----------
const OV = []; let guard = false, ignorePop = 0, ovT = 0;
// Le bouton « retour » ferme une couche sans faire remonter la page (le navigateur ne remet pas l'ancienne position).
try { history.scrollRestoration = 'manual'; } catch (e) {}
function ovSync() { clearTimeout(ovT); ovT = setTimeout(ovSyncNow, 0); }
function ovSyncNow() {
  if (OV.length && !guard) { history.pushState({famOv: 1}, ''); guard = true; }
  else if (!OV.length && guard) { guard = false; ignorePop++; history.back(); }
}
addEventListener('popstate', () => {
  if (ignorePop) { ignorePop--; return; }
  guard = false; const top = OV.at(-1);
  if (top) (top.back || top.close)(); ovSync();
});
const rubber = (x, d, c = 0.55) => (x * d * c) / (d + c * x);
function sheet({title = '', body = '', foot = '', cls = '', onClose, modal} = {}) {
  // Ouvert depuis une page (le Profil) : c'est une page de plus, qui glisse depuis la droite. Les questions oui / non restent des fenêtres.
  if (!modal && OV.at(-1)?.sh?.classList.contains('pg')) return fullPage({title, body, foot, onClose});
  const z = 61 + OV.length * 2, scrim = el('div', 'scrim'), sh = el('div', 'sh ' + cls);
  scrim.style.zIndex = z - 1; sh.style.zIndex = z;
  sh.setAttribute('role', 'dialog'); sh.setAttribute('aria-modal', 'true');
  sh.innerHTML = `<div class="grab"><i></i></div><div class="sh-h"><h2>${title}</h2><button class="iconbtn" data-x aria-label="Fermer">${ic('close')}</button></div><div class="sh-b">${body}</div>${foot ? `<div class="sh-f">${foot}</div>` : ''}`;
  document.body.append(scrim, sh);
  const o = {sh, scrim, closed: false, close() {
    if (o.closed) return; o.closed = true; const i = OV.indexOf(o); if (i >= 0) OV.splice(i, 1);
    sh.classList.remove('on'); scrim.classList.remove('on'); setTimeout(() => { sh.remove(); scrim.remove(); }, 480);
    onClose?.(); ovSync(); if (UI.setSheet && o !== UI.setSheet) setRefresh();   // la page Profil montre tout de suite le nouveau réglage
  }};
  scrim.onclick = () => o.close(); sh.querySelector('[data-x]').onclick = () => o.close();
  // Tirer la feuille vers le bas pour la fermer : elle suit le doigt, et part si le geste va assez loin ou vite.
  let y0 = 0, dy = 0, H = [], on = false;
  const start = e => { if (e.target.closest('button,input,textarea,select')) return; on = true; y0 = e.clientY; dy = 0; H = [[e.timeStamp, e.clientY]]; sh.classList.add('drag'); try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) {} };
  const move = e => { if (!on) return; dy = e.clientY - y0; H.push([e.timeStamp, e.clientY]); if (H.length > 6) H.shift(); sh.style.transform = `translateY(${dy > 0 ? dy : -rubber(-dy, sh.offsetHeight)}px)`; scrim.style.opacity = String(clamp(1 - dy / sh.offsetHeight, 0, 1)); };
  const end = () => { if (!on) return; on = false; sh.classList.remove('drag'); scrim.style.opacity = ''; const [ta, ya] = H[0], [tb, yb] = H.at(-1), v = (yb - ya) / Math.max(1, tb - ta); sh.style.transform = ''; if (dy + v * 180 > sh.offsetHeight * 0.33 || v > 0.7) o.close(); };
  for (const h of sh.querySelectorAll('.grab,.sh-h')) { h.addEventListener('pointerdown', start); h.addEventListener('pointermove', move); h.addEventListener('pointerup', end); h.addEventListener('pointercancel', end); }
  requestAnimationFrame(() => requestAnimationFrame(() => { scrim.classList.add('on'); sh.classList.add('on'); }));
  OV.push(o); ovSync(); return o;
}
// Une vraie page plein écran (le Profil) : elle glisse depuis la droite, la flèche ou le bouton « retour » du téléphone la ferme.
function fullPage({title = '', body = '', foot = '', cls = '', onClose} = {}) {
  const z = 61 + OV.length * 2, sh = el('div', 'pg ' + cls), prev = OV.at(-1)?.sh?.classList.contains('pg') ? OV.at(-1).sh : null;
  sh.style.zIndex = z; sh.setAttribute('role', 'dialog'); sh.setAttribute('aria-modal', 'true'); sh.setAttribute('aria-label', title);
  sh.innerHTML = `<div class="pg-h"><button class="iconbtn" data-x aria-label="Retour">${ic('chevL')}</button><h2>${title}</h2><span></span></div><div class="sh-b pg-b">${body}</div>${foot ? `<div class="sh-f pg-f">${foot}</div>` : ''}`;
  document.body.append(sh);
  const o = {sh, closed: false, close() {
    if (o.closed) return; o.closed = true; const i = OV.indexOf(o); if (i >= 0) OV.splice(i, 1);
    sh.classList.remove('on'); prev?.classList.remove('under'); setTimeout(() => sh.remove(), 480); onClose?.(); ovSync();
  }};
  sh.querySelector('[data-x]').onclick = () => o.close();
  // Glisser depuis le bord gauche vers la droite : la page suit le doigt et se ferme si le geste va assez loin.
  let x0 = 0, dx = 0, on = false;
  sh.addEventListener('pointerdown', e => { if (e.clientX - sh.getBoundingClientRect().left > 28 || e.pointerType === 'mouse') return; on = true; x0 = e.clientX; dx = 0; sh.classList.add('drag'); });
  sh.addEventListener('pointermove', e => { if (!on) return; dx = Math.max(0, e.clientX - x0); sh.style.transform = `translateX(${dx}px)`; });
  const end = () => { if (!on) return; on = false; sh.classList.remove('drag'); sh.style.transform = ''; if (dx > sh.offsetWidth * 0.3) o.close(); };
  sh.addEventListener('pointerup', end); sh.addEventListener('pointercancel', end);
  requestAnimationFrame(() => requestAnimationFrame(() => { sh.classList.add('on'); prev?.classList.add('under'); }));
  OV.push(o); ovSync(); return o;
}
const closeSheets = () => { for (const o of [...OV].reverse()) if (o.sh) o.close(); };
const topSheet = () => [...OV].reverse().find(o => o.sh);
function ask(title, text, yes, no = 'Annuler', danger) {
  return new Promise(res => {
    let done = false;
    const o = sheet({modal: true, title, body: `<p class="muted">${text}</p>`, foot: `<button class="btn ${danger ? 'go' : ''}" data-yes>${yes}</button><button class="btn ghost" data-no>${no}</button>`, onClose: () => { if (!done) res(false); }});
    o.sh.querySelector('[data-yes]').onclick = () => { done = true; res(true); o.close(); };
    o.sh.querySelector('[data-no]').onclick = () => { done = true; res(false); o.close(); };
  });
}

// ---------- Actions (un seul écouteur pour tous les boutons) ----------
const ACT = {};
document.addEventListener('click', e => {
  const t = e.target.closest('[data-act]'); if (!t || t.disabled) return;
  const f = ACT[t.dataset.act]; if (!f) return;
  e.preventDefault(); f(t, e);
});
// Le chiffre qui monte de 0 (une fois, quand l'onglet s'ouvre).
function countUp(root) {
  if (RM.matches) return;
  for (const n of $$('[data-count]', root)) {
    const v = Number(n.dataset.count), d = Number(n.dataset.dec || 0), fmt = x => d ? fnum(x, d) : fbig(x), t0 = performance.now();
    if (!(v > 0)) continue;
    const step = t => { const k = Math.min(1, (t - t0) / 900), e = 1 - Math.pow(1 - k, 3); n.textContent = fmt(v * e); if (k < 1) requestAnimationFrame(step); };
    n.textContent = fmt(0); requestAnimationFrame(step);
  }
}
function ring(f, {s = 64, w = 7, c = 'var(--t)', label = '', sub = ''} = {}) {
  const r = (s - w) / 2, L = 2 * Math.PI * r, off = L * (1 - clamp(f || 0, 0, 1));
  return `<div class="ring" style="width:${s}px;height:${s}px"><svg width="${s}" height="${s}"><circle class="rb" cx="${s / 2}" cy="${s / 2}" r="${r}" stroke-width="${w}"/><circle class="rf" cx="${s / 2}" cy="${s / 2}" r="${r}" stroke-width="${w}" stroke="${c}" stroke-dasharray="${L.toFixed(1)}" stroke-dashoffset="${UI.anim && !RM.matches ? L.toFixed(1) : off.toFixed(1)}" data-off="${off.toFixed(1)}"/></svg><b>${label}</b>${sub ? `<small>${sub}</small>` : ''}</div>`;
}
const playRings = root => requestAnimationFrame(() => requestAnimationFrame(() => $$('.rf[data-off]', root).forEach(c => { c.style.strokeDashoffset = c.dataset.off; })));
const initial = () => (prof().name || FamAcc.cur()?.name || '?').trim().charAt(0).toUpperCase() || '?';

// ---------- Écrans ----------
function show(name, arg) {
  closeSheets(); UI.screen = name; if (name !== 'main') document.documentElement.classList.remove('home');
  ({welcome: vWelcome, signup: vSignup, login: vLogin, quiz: vQuiz, main: vMain})[name](arg);
  setBar(); window.scrollTo(0, 0);
}
ACT.go = t => show(t.dataset.to);
function route() {
  const a = FamAcc.cur();
  if (!a) return show('welcome');
  if (UI.relog) { const e = UI.relog; UI.relog = null; return show('login', {email: e, again: true}); }
  const p = FS.get('profile', 'main');
  if (!p?.done) return show('quiz');
  if (!progOf()) FS.put('prog', 'main', famGenerate(p));
  show('main');
  if (typeof liveResume === 'function' && liveResume()) return;
  if (!p.tuto && typeof tutoStart === 'function') setTimeout(tutoStart, 700);
}

function vWelcome(still) {
  // Sur un téléphone, dans le navigateur : on installe d'abord l'appli (sur iPhone, l'appli installée a sa propre mémoire).
  const web = !INST.std && INST.mobile && !localStorage.getItem('fam:web');
  const bot = UI.installed ? `<div class="inst-ok">${ic('check')}<b>C'est installé !</b><span>Ouvre « TNR Famille » depuis ton écran d'accueil.</span></div><button class="link wl-link" data-act="web-ok">Continuer ici</button>`
    : web ? `<p class="wl-step">Étape 1 sur 2 · 30 secondes</p><button class="btn" data-act="install">${ic('down')} Installer l'application</button><button class="link wl-link" data-act="web-ok">Continuer dans le navigateur</button>`
    : `<button class="btn" data-act="go" data-to="signup">Créer mon compte</button><button class="btn ghost" data-act="go" data-to="login">J'ai déjà un compte</button>${!INST.std && !INST.mobile ? '<button class="link wl-link" data-act="install">L\'avoir sur mon téléphone</button>' : ''}`;
  A.innerHTML = `<div class="scr welcome ${still ? '' : 'scr-in'}">
    <div class="wl-bg"><i></i><i></i><i></i></div>
    <div class="logo"><b>TNR</b><span>FAMILLE</span></div>
    <div class="wl-mid"><h1>Bouge mieux,<br>à ton rythme.</h1>
      <p>Des séances faites pour toi, de 15 minutes à 1 heure. À la salle ou à la maison. Oscar suit tes progrès.</p>
      <div class="wl-feat"><span>${ic('dumb')}Séances adaptées</span><span>${ic('bowl')}Repas simples</span><span>${ic('chart')}Progrès visibles</span></div></div>
    <div class="wl-bot">${bot}</div></div>`;
}

// ---------- Installer l'appli : gratuit, sans App Store ni Play Store ----------
// Android : le vrai bouton « Installer » du téléphone. iPhone : 3 gestes guidés dans Safari. Ordinateur : le lien à ouvrir sur le téléphone.
const INST = (() => {
  const ua = navigator.userAgent, ios = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  return {
    get std() { return matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; },
    ios, android: /Android/i.test(ua), mobile: ios || /Android|Mobile/i.test(ua),
    safari: ios && !/CriOS|FxiOS|EdgiOS|OPiOS|GSA\//.test(ua),
    inapp: /FBAN|FBAV|FB_IAB|Instagram|Messenger|Snapchat|Line\/|MicroMessenger|TikTok|musical_ly|; wv\)/i.test(ua)
  };
})();
const famUrl = () => location.origin + location.pathname.replace(/[^/]*$/, '');
ACT['web-ok'] = () => { localStorage.setItem('fam:web', '1'); UI.installed = false; vWelcome(true); };
ACT.install = async () => {
  const e = window.FAM_BIP;
  if (e) {
    try { await e.prompt(); const r = await e.userChoice; window.FAM_BIP = null; if (r?.outcome === 'accepted') instDone(); } catch (x) { instSheet(); }
    return;
  }
  instSheet();
};
function instDone() {
  UI.installed = true; buzz([20, 40, 20]); closeSheets();
  if (UI.screen === 'welcome') vWelcome(true); else toast('C\'est installé : ouvre « TNR Famille » depuis ton écran d\'accueil.', 4000);
}
function instSheet() {
  const url = famUrl(), a = FamAcc.cur();
  let title, steps, foot = '';
  if (INST.inapp) {
    title = 'Ouvre le lien dans ton navigateur';
    steps = [['dots', 'Touche ··· ou ⋮, en haut ou en bas de l\'écran.'], ['arrow', `Choisis « Ouvrir dans ${INST.ios ? 'Safari' : 'Chrome'} » (ou « Ouvrir dans le navigateur »).`], ['down', 'Là, touche « Installer l\'application ».']];
  } else if (INST.ios) {
    title = 'Installer sur iPhone';
    steps = [['share', INST.safari ? 'Touche le bouton Partager. Tu ne le vois pas ? Touche ··· puis « Partager ».' : 'Touche le bouton Partager, dans la barre d\'adresse.'],
      ['addsq', 'Descends un peu, puis touche « Sur l\'écran d\'accueil ».'], ['check', 'Touche « Ajouter ». L\'appli apparaît sur ton écran d\'accueil.']];
    if (a) steps.push(['user', a.local ? 'Tes séances sont gardées dans ce navigateur : relie d\'abord ton compte à Oscar (Mon compte), pour les retrouver dans l\'appli.' : 'Ensuite, ouvre l\'appli et connecte-toi avec ton e-mail : tout revient.']);
    if (INST.safari && !INST.inapp && /iPhone|iPod/.test(navigator.userAgent)) foot = `<p class="inst-here">Le bouton est juste en dessous ${ic('chevD')}</p>`;
  } else if (INST.android) {
    title = 'Installer sur Android';
    steps = [['dots', 'Touche le menu ⋮ du navigateur, en haut à droite. Tu vois « Ouvrir dans Chrome » ? Touche-le d\'abord.'], ['down', 'Touche « Installer l\'application » ou « Ajouter à l\'écran d\'accueil ».'], ['check', 'Confirme : l\'appli arrive avec tes autres applis.']];
  } else {
    title = 'L\'avoir sur ton téléphone';
    steps = [['phone', 'Envoie-toi ce lien, puis ouvre-le sur ton téléphone.'], ['down', 'Touche « Installer l\'application » et suis les 3 gestes.'], ['check', 'C\'est gratuit, sans App Store ni Play Store.']];
  }
  const o = sheet({title, cls: 'inst', body: `<ol class="isteps">${steps.map(([i, t], k) => `<li><span class="n">${k + 1}</span>${ic(i)}<span>${esc(t)}</span></li>`).join('')}</ol>
    ${INST.inapp || !INST.mobile ? `<div class="copy"><input class="inp" readonly value="${esc(url)}" aria-label="Lien de l'appli"><button class="btn sm soft" data-copy>${ic('copy')} Copier</button></div>` : ''}
    <p class="tiny muted">Gratuit. L'appli est la même que dans le navigateur : rien à télécharger depuis un store.</p>`, foot});
  o.sh.querySelector('[data-copy]')?.addEventListener('click', async () => {
    const i = o.sh.querySelector('.copy input');
    try { await navigator.clipboard.writeText(url); } catch (x) { i.select(); document.execCommand?.('copy'); }
    buzz(8); toast('Lien copié');
  });
}
// Le téléphone dit « on peut installer » (Android) : le bouton ouvre alors la vraie fenêtre d'installation.
document.addEventListener('fam-bip', () => { if (UI.screen === 'welcome' && !UI.installed) vWelcome(true); });
addEventListener('appinstalled', () => { window.FAM_BIP = null; instDone(); });
matchMedia('(display-mode: standalone)').addEventListener?.('change', () => { if (UI.screen === 'welcome') vWelcome(true); });
const pwField = (id, ac) => `<div class="pw"><input class="inp" id="${id}" type="password" autocomplete="${ac}" minlength="8" required><button type="button" data-act="eye" aria-label="Montrer le mot de passe">${ic('eye')}</button></div>`;
ACT.eye = t => { const i = t.parentElement.querySelector('input'); i.type = i.type === 'password' ? 'text' : 'password'; };
const ERR = {exists: 'Ce compte existe déjà : connecte-toi.', 'exists-local': 'Ce compte existe déjà sur ce téléphone : connecte-toi.', weak: 'Mot de passe trop simple : 8 caractères au moins.', rate: 'Trop d\'essais d\'un coup : attends une minute.', badlogin: 'E-mail ou mot de passe incorrect.', net: 'Pas de réseau : réessaie dans un instant.', closed: 'Les inscriptions sont fermées : demande à Oscar.', other: 'Ça n\'a pas marché : réessaie.'};
const okEmail = e => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.trim());
function vSignup() {
  A.innerHTML = `<form class="scr auth scr-in" id="fSign" novalidate>
    <button type="button" class="iconbtn backbtn" data-act="go" data-to="welcome" aria-label="Retour">${ic('chevL')}</button>
    <h1>Crée ton compte</h1><p class="lead">Ton prénom, ton e-mail et un mot de passe. C'est tout.</p>
    <div class="field"><label for="sn">Ton prénom</label><input class="inp" id="sn" autocomplete="given-name" maxlength="30" required></div>
    <div class="field"><label for="se">E-mail</label><input class="inp" id="se" type="email" inputmode="email" autocomplete="email" autocapitalize="off" required></div>
    <div class="field"><label for="sp">Mot de passe</label>${pwField('sp', 'new-password')}<small class="muted tiny">8 caractères au moins.</small></div>
    <p class="err" id="sErr" role="alert"></p>
    <div class="q-foot"><button class="btn" id="sGo">Créer mon compte</button><button type="button" class="link" data-act="go" data-to="login">J'ai déjà un compte</button></div></form>`;
  $('#fSign').onsubmit = async e => {
    e.preventDefault();
    const name = $('#sn').value.trim(), email = $('#se').value.trim().toLowerCase(), pw = $('#sp').value, er = $('#sErr'), b = $('#sGo');
    $$('.inp').forEach(i => i.classList.remove('bad'));
    if (!name) { $('#sn').classList.add('bad'); er.textContent = 'Écris ton prénom.'; return; }
    if (!okEmail(email)) { $('#se').classList.add('bad'); er.textContent = 'Vérifie ton e-mail.'; return; }
    if (pw.length < 8) { $('#sp').classList.add('bad'); er.textContent = ERR.weak; return; }
    er.textContent = ''; b.classList.add('busy');
    try { await famSignUp(name, email, pw); route(); }
    catch (x) { er.textContent = ERR[famErr(x).code] || ERR.other; b.classList.remove('busy'); }
  };
}
function vLogin(o = {}) {
  A.innerHTML = `<form class="scr auth scr-in" id="fLog" novalidate>
    <button type="button" class="iconbtn backbtn" data-act="go" data-to="welcome" aria-label="Retour">${ic('chevL')}</button>
    <h1>${o.again ? 'Reconnecte-toi' : 'Content de te revoir'}</h1><p class="lead">${o.again ? 'Ta connexion a expiré. Tes séances sont bien gardées sur ce téléphone.' : 'Ton e-mail et ton mot de passe.'}</p>
    <div class="field"><label for="le">E-mail</label><input class="inp" id="le" type="email" inputmode="email" autocomplete="email" autocapitalize="off" value="${esc(o.email || '')}" required></div>
    <div class="field"><label for="lp">Mot de passe</label>${pwField('lp', 'current-password')}</div>
    <p class="err" id="lErr" role="alert"></p>
    <div class="q-foot"><button class="btn" id="lGo">Se connecter</button><button type="button" class="link" data-act="forgot">Mot de passe oublié ?</button></div></form>`;
  $('#fLog').onsubmit = async e => {
    e.preventDefault();
    const email = $('#le').value.trim().toLowerCase(), pw = $('#lp').value, er = $('#lErr'), b = $('#lGo');
    if (!okEmail(email)) { er.textContent = 'Vérifie ton e-mail.'; return; }
    if (!pw) { er.textContent = 'Écris ton mot de passe.'; return; }
    er.textContent = ''; b.classList.add('busy');
    try { await famSignIn(email, pw); route(); }
    catch (x) { er.textContent = ERR[famErr(x).code] || ERR.other; b.classList.remove('busy'); }
  };
}
ACT.forgot = () => sheet({title: 'Mot de passe oublié', body: `<p>Pas de panique : demande à Oscar. Il peut te donner un nouveau mot de passe depuis son appli coach.</p><p class="note">Ton compte est seulement sur ce téléphone ? Tu peux aussi en recréer un : tes séances déjà faites ici restent sur ce téléphone.</p>`});

// ---------- Comptes : sur le serveur si Oscar l'a activé, sinon sur ce téléphone ----------
async function famSignUp(name, email, pw) {
  if (FamAcc.byEmail(email)) throw {code: 'exists-local'};
  let acc = null;
  if (await famRecheck()) {
    try { const r = await BK.signUp(email, pw); acc = {uid: r.uid, email, name, local: false}; }
    catch (e) { const x = famErr(e); if (['exists', 'weak', 'rate'].includes(x.code)) throw x; }
  }
  if (!acc) { const salt = famId(); acc = {uid: 'loc-' + famId(), email, name, local: true, salt, hash: await famHash(pw, salt)}; }
  FamAcc.upsert(acc); FamAcc.setCur(acc.uid); FS.open(acc.uid);
  FS.put('profile', 'main', {...(FS.get('profile', 'main') || {}), name, email, created: today()});
  FamSync.soon(50); return acc;
}
// Recopie les données d'un compte du téléphone vers le compte du serveur (rien ne se perd).
function famMove(fromUid) {
  let o = {}; try { o = JSON.parse(localStorage.getItem('fam:data:' + fromUid) || '{}'); } catch (e) {}
  const D = o.D || {}, M = o.M || {};
  for (const col in D) for (const id in D[col]) { const k = col + '/' + id; if ((M[k] || 0) > (FS.M[k] || 0)) { (FS.D[col] ||= {})[id] = D[col][id]; FS.M[k] = M[k]; FS.Q[k] = M[k]; } }
  FS.save();
}
async function famSignIn(email, pw) {
  const loc = FamAcc.byEmail(email);
  if (await famRecheck()) {
    try {
      const r = await BK.signIn(email, pw);
      const acc = FamAcc.upsert({uid: r.uid, email, name: loc?.name || '', local: false});
      FamAcc.setCur(acc.uid); FS.open(acc.uid);
      if (loc?.local) { famMove(loc.uid); FamAcc.saveAll(FamAcc.all().filter(a => a.uid !== loc.uid)); }
      await FamSync.run();
      if (!acc.name) { acc.name = prof().name || ''; FamAcc.upsert(acc); }
      return acc;
    } catch (e) { const x = famErr(e); if (!loc?.local || (x.code !== 'badlogin' && x.code !== 'net')) throw x; }
  }
  if (loc?.local) {
    if (await famHash(pw, loc.salt) !== loc.hash) throw {code: 'badlogin'};
    FamAcc.setCur(loc.uid); FS.open(loc.uid); return loc;
  }
  if (loc && !loc.local && !BK?.on) throw {code: 'net'};
  throw {code: BK ? 'badlogin' : 'net'};
}
// Un compte créé sur le téléphone avant qu'Oscar n'active la synchro : on le relie au serveur, données comprises.
async function famLink(pw) {
  const a = FamAcc.cur(); if (!a?.local || !(await famRecheck())) return;
  if (await famHash(pw, a.salt) !== a.hash) throw {code: 'badlogin'};
  let r; try { r = await BK.signUp(a.email, pw); } catch (e) { if (famErr(e).code !== 'exists') throw e; r = await BK.signIn(a.email, pw); }
  FamAcc.upsert({uid: r.uid, email: a.email, name: a.name, local: false}); FamAcc.saveAll(FamAcc.all().filter(x => x.uid !== a.uid));
  FamAcc.setCur(r.uid); FS.open(r.uid); famMove(a.uid); await FamSync.run();
}

// ---------- Le questionnaire (1 minute, une question par écran) ----------
const DEF_DAYS = {1: [2], 2: [0, 3], 3: [0, 2, 4], 4: [0, 1, 3, 4], 5: [0, 1, 2, 4, 5], 6: [0, 1, 2, 3, 4, 5]};
const QZ = [
  {id: 'sex', t: 'Tu es…', sub: 'Pour adapter tes séances et tes repères.', type: 'one', opts: [['f', 'Une femme'], ['m', 'Un homme'], ['x', 'Je préfère ne pas dire']]},
  {id: 'birth', t: 'Ta date de naissance ?', sub: 'Ton âge avance tout seul à chaque anniversaire.', type: 'birth'},
  {id: 'goal', t: 'Ton objectif principal ?', sub: 'Un seul : celui qui compte le plus pour toi.', type: 'one', opts: FAM_GOALS},
  {id: 'level', t: 'En musculation, tu…', type: 'one', opts: [[1, 'Débutes', 'Jamais ou presque'], [2, 'En as déjà fait', 'Un peu, ou il y a longtemps'], [3, 'T\'entraînes souvent', 'Régulièrement, depuis plus d\'un an']]},
  {id: 'effort', when: a => a.level >= 2, t: 'Dans une série, tu t\'arrêtes…', sub: 'Pas de bonne ou de mauvaise réponse : l\'appli t\'aidera à doser.', type: 'one', opts: [['stop', 'Quand ça devient dur', 'Il m\'en reste souvent 4 ou plus'], ['near', 'Quand il m\'en reste 1 ou 2', 'Proche de l\'échec, sans y aller'], ['fail', 'Quand je ne peux plus', 'Jusqu\'à l\'échec, à chaque série']]},
  {id: 'place', t: 'Où vas-tu t\'entraîner ?', type: 'one', opts: [['salle', 'À la salle'], ['maison', 'À la maison'], ['les2', 'Les deux', 'Le programme marche dans les deux']]},
  {id: 'equip', when: a => a.place !== 'salle', t: 'Ton matériel à la maison', sub: 'Touche tout ce que tu as. Rien ? Pas de souci : le poids du corps suffit.', type: 'multi', opts: FAM_EQUIP, none: 'Rien du tout'},
  {id: 'freq', t: 'Combien de séances de muscu par semaine ?', sub: a => famBones(a) ? '2 séances par semaine suffisent pour garder des muscles et des os solides.' : 'Conseil : 2 ou 3 suffisent pour bien progresser.', type: 'chips', opts: [[1, '1'], [2, '2'], [3, '3'], [4, '4'], [5, '5'], [6, '6']], unit: 'par semaine'},
  {id: 'days', t: 'Quels jours ?', sub: a => `Choisis ${a.freq} jour${a.freq > 1 ? 's' : ''}. Tu pourras déplacer une séance quand tu veux.`, type: 'days'},
  {id: 'dur', t: 'Combien de temps par séance ?', sub: 'Échauffement compris. Les jours pressés, une version de 15 minutes existe.', type: 'chips', opts: [[20, '20', 'min'], [30, '30', 'min'], [45, '45', 'min'], [60, '60', 'min'], [75, '75', 'min']]},
  {id: 'sport', t: 'Tu fais un autre sport ?', sub: 'On l\'ajoute à ta semaine pour bien doser la fatigue.', type: 'one', opts: [['', 'Non'], ...FAM_SPORTS]},
  {id: 'sportdays', when: a => a.sport, t: a => sportName(a.sport) + ' : quels jours ?', sub: 'Touche tes jours habituels.', type: 'days', free: true},
  {id: 'zones', t: 'Une zone à ménager ?', sub: 'On évite les exercices qui la chargent. Douleur forte ou qui dure : parles-en à un médecin.', type: 'multi', opts: FAM_ZONES, none: 'Aucune'},
  {id: 'meals', t: 'Et les repas ?', type: 'one', opts: [['plan', 'Je veux suivre mes repas', 'Idées de plats, semaine, protéines et eau'], ['non', 'Non merci', 'Tu pourras toujours les noter dans Repas']]},
  {id: 'veg', when: a => a.meals === 'plan', t: 'Tu manges…', type: 'one', opts: [['', 'De tout'], ['vege', 'Végétarien']]},
  {id: 'kg', t: 'Ton poids', sub: 'Facultatif. Pour te conseiller tes charges et calculer tes protéines. Il reste entre toi et Oscar.', type: 'num', min: 30, max: 200, def: a => a.sex === 'f' ? 65 : 75, unit: 'kg', skip: true},
  {id: 'cm', t: 'Ta taille', sub: 'Facultatif. Avec ton poids, elle sert à calculer tes calories.', type: 'num', min: 120, max: 220, def: a => a.sex === 'f' ? 165 : 177, unit: 'cm', skip: true},
  {id: 'actlv', when: a => a.meals !== 'non', t: 'Ta journée type ?', sub: 'En dehors du sport : ton travail, tes études, la maison. Tes séances sont comptées à part.', type: 'one', opts: FAM_ACTLV},
  {id: 'kcalr', when: a => a.meals !== 'non' && a.cm && a.kg && a.actlv, t: 'Tes calories', sub: 'Les calories, c\'est l\'énergie que ton corps utilise. Voici les tiennes :', type: 'kcal'}
];
const qSteps = a => QZ.filter(s => !s.when || s.when(a));
const qv = (x, a) => typeof x === 'function' ? x(a) : x;
function vQuiz(o = {}) {
  const p = prof();
  if (!UI.q || o.edit) UI.q = {i: 0, dir: 1, edit: !!o.edit, a: o.edit ? {...p, sport: p.sport?.kind || '', sportdays: p.sport?.days || [], veg: p.veg ? 'vege' : '', flex: !(p.days || []).length} : {}};
  qRender();
}
// stay = on coche sur place (choix multiples, jours) : l'écran ne rejoue pas son entrée, il change juste la coche.
function qRender(stay) {
  const Q = UI.q, a = Q.a, L = qSteps(a);
  Q.busy = false;
  if (Q.i >= L.length) return qFinish();
  const s = L[Q.i], val = a[s.id], title = qv(s.t, a), sub = qv(s.sub, a);
  let body = '', foot = '';
  if (s.type === 'one') body = `<div class="opts">${s.opts.map(([v, t, d, e]) => `<button class="opt ${String(val) === String(v) && val !== undefined ? 'on' : ''}" data-act="q-one" data-v="${esc(v)}">${e ? `<span class="oi">${e}</span>` : ''}<span><b>${esc(t)}</b>${d ? `<small>${esc(d)}</small>` : ''}</span><span class="ck">${ic('check')}</span></button>`).join('')}</div>`;
  else if (s.type === 'multi') {
    const cur = new Set(val || []);
    body = `<div class="opts">${s.opts.map(([v, t]) => `<button class="opt ${cur.has(v) ? 'on' : ''}" data-act="q-multi" data-v="${v}"><span><b>${esc(t)}</b></span><span class="ck">${ic('check')}</span></button>`).join('')}<button class="opt ${val && !cur.size ? 'on' : ''}" data-act="q-none"><span><b>${esc(s.none)}</b></span><span class="ck">${ic('check')}</span></button></div>`;
    foot = `<button class="btn" data-act="q-next" ${val ? '' : 'disabled'}>Continuer</button>`;
  } else if (s.type === 'chips') body = `<div class="sg tall">${s.opts.map(([v, t, sm]) => `<button class="${val === v ? 'on' : ''}" data-act="q-chip" data-v="${v}">${t}${sm ? `<small>${sm}</small>` : ''}</button>`).join('')}</div>${s.unit ? `<p class="small muted" style="text-align:center;margin-top:10px">${s.unit}</p>` : ''}`;
  else if (s.type === 'num') {
    const d = val ?? qv(s.def, a);
    body = `<div class="stepper"><button class="iconbtn" data-act="q-num" data-d="-1" aria-label="Moins">${ic('minus')}</button><input id="qn" type="number" inputmode="numeric" min="${s.min}" max="${s.max}" value="${d}" aria-label="${esc(title)}"><span class="unit">${s.unit}</span><button class="iconbtn" data-act="q-num" data-d="1" aria-label="Plus">${ic('plus')}</button></div>`;
    foot = `<button class="btn" data-act="q-next">Continuer</button>${s.skip ? '<button class="link" data-act="q-skip">Passer</button>' : ''}`;
  } else if (s.type === 'birth') {
    const b = qBd(a), Y = new Date().getFullYear(), st = (id, k, v, mn, mx, lab) => `<div class="stepper"><button class="iconbtn" data-act="q-bd" data-k="${k}" data-d="-1" aria-label="Moins">${ic('minus')}</button><input id="${id}" type="number" inputmode="numeric" min="${mn}" max="${mx}" value="${v}" aria-label="${lab}"><button class="iconbtn" data-act="q-bd" data-k="${k}" data-d="1" aria-label="Plus">${ic('plus')}</button></div>`;
    body = `<div class="bday"><p class="kick">Jour</p>${st('bdD', 'd', b.d, 1, 31, 'Jour')}
      <p class="kick">Mois</p><div class="mgrid">${MONTHS_S.map((n, i) => `<button class="${b.m === i + 1 ? 'on' : ''}" data-act="q-bm" data-v="${i + 1}">${n}</button>`).join('')}</div>
      <p class="kick">Année</p>${st('bdY', 'y', b.y, Y - 100, Y - 10, 'Année')}<p class="bd-age" id="bdAge"></p></div>`;
    foot = `<button class="btn" data-act="q-next">Continuer</button>`;
  } else if (s.type === 'kcal') {
    const kc = famKcal({...a, freq: a.freq});
    body = kc ? kcalHtml(kc, a) : '<p class="muted">Il manque ta taille ou ton poids : tu pourras les ajouter plus tard dans Repas.</p>';
    foot = `<button class="btn" data-act="q-next">Continuer</button>`;
  } else if (s.type === 'days') {
    if (!s.free && val === undefined) a.days = DEF_DAYS[a.freq] ? [...DEF_DAYS[a.freq]] : [];
    const cur = new Set((s.free ? a.sportdays : a.days) || []), flex = !s.free && a.flex;
    body = `<div class="days">${DAYS_S.map((d, i) => `<button class="chip ${cur.has(i) && !flex ? 'on' : ''}" data-act="q-day" data-v="${i}">${d}</button>`).join('')}</div>
      ${s.free ? '' : `<p class="small muted" style="margin-top:14px" id="qCount">${flex ? 'Pas de jours fixes : l\'appli te propose ta prochaine séance.' : cur.size + ' sur ' + a.freq}</p><button class="opt ${flex ? 'on' : ''}" data-act="q-flex" style="margin-top:12px"><span><b>Pas de jours fixes</b><small>Je m'entraîne quand je peux</small></span><span class="ck">${ic('check')}</span></button>`}`;
    const okN = s.free ? cur.size > 0 : flex || cur.size === a.freq;
    foot = `<button class="btn" data-act="q-next" ${okN ? '' : 'disabled'}>Continuer</button>`;
  }
  A.innerHTML = `<div class="scr quiz ${Q.dir < 0 ? 'q-back' : ''} ${stay ? 'still' : ''}">
    <div class="q-top"><button class="iconbtn" data-act="q-back" aria-label="Retour">${ic('chevL')}</button><div class="q-bar"><i style="width:${Math.round(100 * (Q.i + (stay ? 1 : 0)) / L.length)}%"></i></div><span class="small muted num" style="min-width:3.2em;text-align:right">${Q.i + 1}/${L.length}</span></div>
    <div class="q-body ${stay ? '' : 'q-anim'}"><h1>${esc(title)}</h1>${sub ? `<p class="sub">${esc(sub)}</p>` : ''}${body}<div class="q-foot">${foot}</div></div></div>`;
  requestAnimationFrame(() => { const b = $('.q-bar i'); if (b) b.style.width = Math.round(100 * (Q.i + 1) / L.length) + '%'; });
  if (s.type === 'kcal' && !stay) { UI.anim = true; countUp(A); UI.anim = false; }
  if (s.type === 'birth') { $('#bdD').oninput = $('#bdY').oninput = qBdSync; qBdSync(); }
}
const qStep = () => qSteps(UI.q.a)[UI.q.i];
// La date de naissance : jour et année avec − et +, le mois en 12 touches (pas de liste déroulante).
function qBd(a) {
  if (!a.bd) { const b = a.birth ? a.birth.split('-').map(Number) : null; a.bd = b ? {y: b[0], m: b[1], d: b[2]} : {y: new Date().getFullYear() - (Number(a.age) || 35), m: 0, d: 1}; }
  return a.bd;
}
const bdMax = (y, m) => m ? new Date(y, m, 0).getDate() : 31;
function qBdSync() {
  const b = UI.q?.a?.bd, iD = $('#bdD'), iY = $('#bdY'); if (!b || !iD) return;
  b.y = Number(iY.value) || b.y; b.d = clamp(Number(iD.value) || 1, 1, bdMax(b.y, b.m));
  const age = b.m ? famAgeOf(`${b.y}-${String(b.m).padStart(2, '0')}-${String(b.d).padStart(2, '0')}`) : null;
  $('#bdAge').textContent = age != null && age >= 0 ? `Tu as ${age} ans.` : 'Touche ton mois.';
}
ACT['q-bd'] = t => { const k = t.dataset.k, i = $(k === 'd' ? '#bdD' : '#bdY'), Y = new Date().getFullYear(), b = UI.q.a.bd; i.value = k === 'd' ? clamp((Number(i.value) || 1) + Number(t.dataset.d), 1, bdMax(b.y, b.m)) : clamp((Number(i.value) || Y - 35) + Number(t.dataset.d), Y - 100, Y - 10); buzz(4); qBdSync(); };
ACT['q-bm'] = t => { UI.q.a.bd.m = Number(t.dataset.v); $$('.mgrid button', A).forEach(x => x.classList.toggle('on', x === t)); buzz(6); qBdSync(); };
const qGo = d => { UI.q.dir = d; UI.q.i = Math.max(0, UI.q.i + d); qRender(); };
ACT['q-back'] = () => { if (UI.q.i === 0) { if (UI.q.edit) { UI.q = null; show('main'); } else if (!FamAcc.cur()) show('welcome'); return; } qGo(-1); };
ACT['q-one'] = t => {
  if (UI.q.busy) return; UI.q.busy = true;
  const s = qStep(); let v = t.dataset.v; if (s.id === 'level' || s.id === 'actlv') v = Number(v);
  UI.q.a[s.id] = v; $$('.opt', A).forEach(o => o.classList.toggle('on', o === t)); buzz(8);
  if (s.id === 'level' && v === 1) UI.q.a.effort = 'near';
  if (s.id === 'sport' && !v) UI.q.a.sportdays = [];
  setTimeout(() => qGo(1), 260);
};
ACT['q-multi'] = t => { const s = qStep(), cur = new Set(UI.q.a[s.id] || []); cur.has(t.dataset.v) ? cur.delete(t.dataset.v) : cur.add(t.dataset.v); UI.q.a[s.id] = [...cur]; buzz(5); qRender(true); };
ACT['q-none'] = () => { UI.q.a[qStep().id] = []; buzz(5); qRender(true); };
ACT['q-chip'] = t => { if (UI.q.busy) return; UI.q.busy = true; const s = qStep(); UI.q.a[s.id] = Number(t.dataset.v); if (s.id === 'freq') { delete UI.q.a.days; UI.q.a.flex = false; } buzz(8); qRender(true); setTimeout(() => qGo(1), 240); };
ACT['q-num'] = t => { const s = qStep(), i = $('#qn'); i.value = clamp((Number(i.value) || qv(s.def, UI.q.a)) + Number(t.dataset.d), s.min, s.max); buzz(5); };
ACT['q-skip'] = () => { UI.q.a[qStep().id] = null; qGo(1); };
ACT['q-day'] = t => {
  const s = qStep(), key = s.free ? 'sportdays' : 'days', cur = new Set(UI.q.a[key] || []), v = Number(t.dataset.v);
  if (!s.free) UI.q.a.flex = false;
  cur.has(v) ? cur.delete(v) : cur.add(v); UI.q.a[key] = [...cur].sort(); buzz(6); qRender(true);
};
ACT['q-flex'] = () => { UI.q.a.flex = !UI.q.a.flex; buzz(5); qRender(true); };
ACT['q-next'] = () => {
  const s = qStep(), a = UI.q.a;
  if (s.type === 'num') { const v = Number($('#qn').value); if (!(v >= s.min && v <= s.max)) { $('#qn').focus(); toast(`Entre ${s.min} et ${s.max} ${s.unit}`); return; } a[s.id] = v; }
  if (s.type === 'multi' && !a[s.id]) a[s.id] = [];
  if (s.type === 'birth') {
    qBdSync(); const b = a.bd;
    if (!b.m) { toast('Touche ton mois de naissance'); return; }
    const birth = `${b.y}-${String(b.m).padStart(2, '0')}-${String(b.d).padStart(2, '0')}`, age = famAgeOf(birth);
    if (!(age >= 10 && age <= 100)) { toast('Vérifie ton année de naissance'); return; }
    a.birth = birth; a.age = age;
  }
  qGo(1);
};
function qFinish() {
  const a = UI.q.a, old = prof();
  const p = {...old, name: old.name || FamAcc.cur()?.name || '', done: true, created: old.created || today(), sex: a.sex, age: a.age, birth: a.birth || old.birth || null, goal: a.goal,
    level: a.level, effort: a.effort || 'near', place: a.place, equip: a.place === 'salle' ? [] : a.equip || [], freq: a.freq,
    days: a.flex ? [] : a.days || [], dur: a.dur, sport: a.sport ? {kind: a.sport, days: a.sportdays || []} : null, zones: a.zones || [],
    meals: a.meals, veg: a.veg === 'vege', kg: a.kg || null, cm: a.cm || null, actlv: a.actlv ? Number(a.actlv) : null};
  delete p.meno; // ancienne réponse d'une version d'essai : on ne la garde pas
  const edit = UI.q.edit, coachProg = progOf()?.by === 'coach' ? progOf() : null, prog = coachProg || famGenerate(p);
  if (edit && !coachProg && progOf()?.start) prog.start = progOf().start;
  FS.put('profile', 'main', p); if (!coachProg) FS.put('prog', 'main', prog); UI.q = null;
  // Le programme se construit sous tes yeux : chaque exercice arrive à sa place.
  const ex = prog.sessions[0].items.map(x => EXF[x.ex]);
  A.innerHTML = `<div class="scr"><div class="build"><p class="kick t">${edit ? 'Programme mis à jour' : 'Ton programme'}</p><h1 style="font-size:1.9rem">${esc(prog.name)}</h1>
    <div class="build-stack">${ex.map((e, i) => `<div style="animation-delay:${0.25 + i * 0.18}s">${esc(e.n)}<small>${esc(e.g.split(',')[0])}</small></div>`).join('')}</div>
    <p class="muted" style="opacity:0;animation:pop .5s ${0.4 + ex.length * 0.18}s var(--out) forwards">${plural(prog.sessions.length, 'séance', 'séances')} différentes · ${p.dur}${NB}min · ${p.days.length ? p.days.map(d => DAYS_S[d]).join(', ') : 'quand tu peux'}</p>
    <button class="btn go" data-act="q-done" style="opacity:0;animation:pop .5s ${0.6 + ex.length * 0.18}s var(--out) forwards;max-width:340px">${edit ? 'C\'est noté' : 'Voir ma première séance'}</button></div></div>`;
}
ACT['q-done'] = () => { UI.tab = 'today'; route(); };

// ---------- L'appli : en-tête + onglets ----------
const TABS = [['today', 'Aujourd\'hui', 'sun0'], ['train', 'Séances', 'dumb0'], ['food', 'Repas', 'bowl0'], ['prog', 'Progrès', 'chart']];
function vMain() {
  A.innerHTML = `<header class="top" id="top"></header><main class="page" id="page"></main>
    <nav class="nav" id="nav" aria-label="Onglets">${TABS.map(([k, t, i]) => `<button data-act="tab" data-tab="${k}" class="${UI.tab === k ? 'on' : ''}" aria-label="${t}">${ic(i)}<span>${t}</span></button>`).join('')}</nav>`;
  renderTab(true);
}
let rT = 0;
FS.on(() => { if (UI.quiet) { UI.quiet = false; return; } cancelAnimationFrame(rT); rT = requestAnimationFrame(() => { if (UI.screen === 'main' && !UI.live) renderTab(false); }); });
function renderTab(anim) {
  const page = $('#page'); if (!page) return;
  const y = scrollY; UI.anim = anim || !!UI.ringAnim;
  const [title, html] = ({today: tToday, train: tTrain, food: tFood, prog: tProg})[UI.tab]();
  const unread = FS.list('msg').some(m => m.from === 'coach' && !m.read);
  const tday = UI.tab === 'food' ? dlong(UI.foodDay || today()) : dlong(today());
  // En-tête : une seule petite ligne au-dessus du titre, la date (sur tous les onglets ; dans Repas, le jour choisi).
  $('#top').innerHTML = `<div><small class="tdate">${esc(tday)}</small><h1>${title}</h1></div>${UI.tab === 'today' && UI.screen === 'main' ? perfBubble() : ''}${UI.tab === 'food' ? `<button class="topscan" data-act="pantry" aria-label="Scanner un produit, mes courses">${ic('scan')}</button>` : ''}<button class="avatar" data-act="settings" aria-label="Mon compte">${esc(initial())}${unread ? '<i class="dot"></i>' : ''}</button>`;
  page.className = 'page' + (anim && !RM.matches ? ' anim' : '');
  page.innerHTML = html; fireGo();
  // Semaine parfaite : plus de fond violet (trop de couleurs). Seuls le texte et la flamme de la carte sont violets.
  document.body.classList.remove('perfbg');
  [...page.children].forEach((c, i) => c.style.setProperty('--i', i));
  $$('#nav button').forEach(b => b.classList.toggle('on', b.dataset.tab === UI.tab));
  if (!anim) window.scrollTo(0, y);
  segInit(page);
  homeFit();
  if (PLC.on) plcMark();
  UI.land = null;
  if (UI.anim) playRings(page);
  if (anim) countUp(page);
  UI.anim = false; UI.ringAnim = false;
  clearTimeout(UI.flT); UI.flT = setTimeout(flameCheck, 500);
}
ACT.tab = t => { if (UI.tab !== t.dataset.tab) UI.trainDay = UI.foodDay = null;   // Séances et Repas s'ouvrent toujours sur aujourd'hui
 if (PLC.on) plcCancel(true); typeof tutoEv === 'function' && tutoEv('tab-' + t.dataset.tab); if (UI.tab === t.dataset.tab) { window.scrollTo({top: 0, behavior: 'smooth'}); return; } UI.tab = t.dataset.tab; window.scrollTo(0, 0); renderTab(true); buzz(4); };
// L'accueil tient sur un seul écran : il ne défile jamais. S'il manque de place, il se resserre (classe tight).
function homeFit() {
  const on = UI.tab === 'today' && UI.screen === 'main', page = $('#page');
  document.documentElement.classList.toggle('home', on);
  if (!page) return;
  const H = document.documentElement, LV = ['tight', 'tight2', 'tight3', 'tight4', 'tight5'];
  H.classList.remove('hsmall', 'hscroll');
  if (!on) { page.style.height = ''; page.classList.remove(...LV); return; }
  window.scrollTo(0, 0);
  const room = () => innerHeight - ($('#top')?.offsetHeight || 0) - ($('#nav')?.offsetHeight || 0);
  page.classList.remove(...LV); page.style.height = room() + 'px';
  // La Forme du jour garde la même hauteur, répondue ou pas : on retient la hauteur des questions.
  const ck = page.querySelector('.card.chkd'); if (ck) ck.style.minHeight = (Number(localStorage.getItem('fam:chkH')) || 185) + 'px';
  // La hauteur qu'il faut, sans compter l'animation d'entrée (les cartes qui glissent ne comptent pas).
  const need = () => { const cs = getComputedStyle(page), K = [...page.children]; return K.reduce((h, c) => h + c.offsetHeight, 0) + (parseFloat(cs.rowGap) || 0) * Math.max(0, K.length - 1) + parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom); };
  const hl = page.querySelector('.hlist'); if (hl) hl.style.maxHeight = '';
  for (const c of LV.slice(0, 4)) if (need() > page.clientHeight + 1) page.classList.add(c);
  // Petit écran (ou grande police du téléphone) : le titre tient sur une ligne et les cartes se resserrent encore.
  if (need() > page.clientHeight + 1) { page.classList.add('tight5'); H.classList.add('hsmall'); page.style.height = room() + 'px'; }
  // Les questions de la Forme du jour : on retient leur hauteur (une fois l'écran resserré) ; la carte répondue garde la même.
  const cq = page.querySelector('.card.chk'); if (cq) localStorage.setItem('fam:chkH', cq.offsetHeight);
  // Encore trop haut (plusieurs séances ou activités) : la liste du jour se raccourcit et on la fait glisser.
  const over = need() - page.clientHeight;
  if (hl && over > 1) { hl.style.maxHeight = Math.max(50, hl.offsetHeight - over) + 'px'; hl.classList.add('more'); }
  // Toujours trop haut (très petit écran) : rien n'est coupé, la page défile, comme les autres pages.
  if (need() > page.clientHeight + 1) { H.classList.add('hscroll'); page.style.height = ''; }
}
addEventListener('resize', () => { if (UI.tab === 'today') homeFit(); });
// Le sélecteur Complète / Allégée / Express : la pastille glisse sous la version choisie.
function segInit(root) {
  for (const s of $$('.seg', root)) {
    const on = s.querySelector('button.on'), k = s.querySelector('.knob'); if (!on || !k) continue;
    k.style.transition = 'none'; k.style.left = on.offsetLeft + 'px'; k.style.width = on.offsetWidth + 'px';
    requestAnimationFrame(() => { k.style.transition = ''; });
  }
}
function segMove(t) {
  const s = t.closest('.seg'); s.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === t));
  const k = s.querySelector('.knob'); if (k) { k.style.left = t.offsetLeft + 'px'; k.style.width = t.offsetWidth + 'px'; }
}

// ---------- Aujourd'hui ----------
const FACES = {energy: ['Énergie', [[1, 'Fatigué', 'sad', 'lo'], [2, 'Ça va', 'mid', 'mid'], [3, 'En forme', 'happy', 'hi']]],
  sleep: ['Sommeil', [[1, 'Mal', 'sad', 'lo'], [2, 'Moyen', 'mid', 'mid'], [3, 'Bien', 'happy', 'hi']]],
  sore: ['Courbatures', [[1, 'Beaucoup', 'sad', 'lo'], [2, 'Un peu', 'mid', 'mid'], [3, 'Aucune', 'happy', 'hi']]]};
const CHK_KEYS = ['energy', 'sleep', 'sore'], CHK_Q = {energy: 'Ton énergie ?', sleep: 'Ton sommeil ?', sore: 'Des courbatures ?'};
// L'étape montrée : celle choisie, sinon la première question sans réponse.
const chkStep = c => UI.chkStep ?? (UI.chkEdit ? 0 : Math.max(0, CHK_KEYS.findIndex(k => !c[k])));
function checkCard() {
  const t = today(), c = FS.get('check', t) || {}, p = prof(), f = famForme(c), reco = famReco();
  if (f != null && !UI.chkEdit) {
    const col = f >= 75 ? 'var(--f)' : f >= 55 ? 'var(--r)' : f >= 35 ? 'var(--gold)' : 'var(--t)';
    return `<div class="card chkd"><div class="row">${ring(f / 100, {s: 68, w: 7, c: col, label: f})}<div style="flex:1;min-width:0"><div class="kick r">Forme du jour</div><h3>${c.sick ? 'Malade' : famFormeWord(f)}</h3></div><button class="link small" data-act="chk-edit">Modifier</button></div></div>`;
  }
  const n = chkStep(c);
  // Une seule ligne à la fois : Énergie, puis Sommeil, puis Courbatures. Les 3 volets glissent l'un après l'autre.
  return `<div class="card chk" id="checkCard"><div class="row sb"><div class="kick r" style="margin:0">${ic('bolt')} Forme du jour</div>
      <div class="chk-dots">${CHK_KEYS.map((k, i) => `<button class="${i === n ? 'on' : ''} ${c[k] ? 'ok' : ''}" data-act="chk-go" data-i="${i}" aria-label="${FACES[k][0]}"></button>`).join('')}</div></div>
    <div class="chk-vp"><div class="chk-tr" style="transform:translateX(${-n * 100}%)">${CHK_KEYS.map((k, i) => `<div class="chk-p" ${i === n ? '' : 'inert'}><h3>${CHK_Q[k]}</h3><div class="chk-f">${FACES[k][1].map(([v, l, ico, cls]) => `<button class="face ${c[k] === v ? 'on ' + cls : ''}" data-act="chk" data-k="${k}" data-v="${v}" data-c="${cls}">${ic(ico)}${l}</button>`).join('')}</div></div>`).join('')}</div></div>
    <div class="row sb chk-ft"><button class="link small" data-act="sick">${c.sick ? 'Je ne suis plus malade' : 'Je suis malade'}</button>${UI.chkEdit ? '<button class="link small" data-act="chk-done">Fini</button>' : `<span class="tiny muted">${n + 1} sur 3</span>`}</div></div>`;
}
function chkGo(card, n) {
  UI.chkStep = n; card.querySelector('.chk-tr').style.transform = `translateX(${-n * 100}%)`;
  card.querySelectorAll('.chk-p').forEach((p, i) => p.toggleAttribute('inert', i !== n));
  card.querySelectorAll('.chk-dots button').forEach((d, i) => d.classList.toggle('on', i === n));
  const lab = card.querySelector('.chk-ft .tiny'); if (lab) lab.textContent = `${n + 1} sur 3`;
}
ACT['chk-go'] = t => { const card = t.closest('.chk'); if (card) { buzz(4); chkGo(card, Number(t.dataset.i)); } };
ACT.chk = t => {
  const k = today(), key = t.dataset.k, c = {...(FS.get('check', k) || {}), [key]: Number(t.dataset.v), at: Date.now()};
  buzz(6); const card = t.closest('.chk'), i = CHK_KEYS.indexOf(key);
  t.parentNode.querySelectorAll('.face').forEach(b => { b.className = 'face' + (b === t ? ' on ' + b.dataset.c : ''); });
  card?.querySelectorAll('.chk-dots button')[i]?.classList.add('ok');
  // La suite : en modification on passe les 3 questions dans l'ordre ; sinon, la prochaine question sans réponse.
  const next = UI.chkEdit ? (i < 2 ? i + 1 : -1) : [1, 2].map(d => (i + d) % 3).find(j => !c[CHK_KEYS[j]]) ?? -1;
  if (next >= 0 && card) { UI.quiet = true; FS.put('check', k, c); setTimeout(() => chkGo(card, next), RM.matches ? 0 : 220); return; }
  // Les 3 réponses sont là : le volet finit son geste, puis la carte devient l'anneau de forme.
  setTimeout(() => { UI.chkEdit = false; UI.chkStep = null; UI.ver = null; UI.ringAnim = true; FS.put('check', k, c); }, RM.matches ? 0 : 260);
};
ACT['chk-edit'] = () => { UI.chkEdit = true; UI.chkStep = 0; renderTab(false); };
ACT['chk-done'] = () => { UI.chkEdit = false; UI.chkStep = null; renderTab(false); };
ACT.sick = async () => {
  const k = today(), c = FS.get('check', k) || {};
  if (!c.sick) { if (!await ask('Malade aujourd\'hui ?', 'Fièvre, poitrine prise, ventre : repos complet. Simple rhume : une séance très légère au plus. On reprend 24 h après la fin des signes.', 'Oui, je suis malade', 'Non')) return; }
  FS.put('check', k, {...c, sick: !c.sick, at: Date.now()}); UI.ver = null; UI.chkEdit = false;
};
// Dans combien de jours, plutôt qu'une date : « demain », « après-demain », « dans 4 jours ».
const dIn = k => { const n = ddiff(k, today()); return n <= 0 ? 'aujourd\'hui' : n === 1 ? 'demain' : n === 2 ? 'après-demain' : `dans ${n} jours`; };
// Une séance faite, sur une ligne : le nom, puis la durée, les séries et les kilos. On la touche : le détail.
const logPill = (l, more = '') => { const ton = famTonnage(l); return `<button class="pill done one" data-act="log" data-id="${l.id}"><span class="lt"><b>${esc(l.name)}</b><small>${u(l.min || 0, 'min')}${l.sid === 'act' ? '' : ' · ' + plural(famSetsDone(l), 'série', 'séries')}${ton ? ' · ' + u(fbig(ton), 'kg') : ''}${more}</small></span>${ic('chevR')}</button>`; };
// Ce qui est prévu aujourd'hui en plus de la séance (sport, activités), en lignes courtes.
function todayExtras(t, row) {
  const sp = prof().sport?.kind, X = [];
  if (sp && (row.sportPlanned || row.sport.length)) X.push(row.sport.length
    ? `<div class="pill sp one"><span class="lt"><b>${esc(sportName(sp))}</b><small>Fait · ${u(row.sport[0].min, 'min')}</small></span></div>`
    : `<div class="pill sp one" data-act="sport-log" role="button" tabindex="0"><span class="lt"><b>${esc(sportName(sp))}</b><small>Touche quand c'est fait</small></span>${ic('chevR')}</div>`);
  for (const a of row.ag) if (!a.done) X.push(agPill(a, t, t, true).replace('class="pill ag', 'class="pill ag one'));
  return X;
}
// La carte de la séance du jour garde toujours la même taille. La séance est une ligne (on la touche : le détail) ;
// s'il y a d'autres activités, elles s'empilent derrière. Toucher la pile la déplie dans la carte : le reste s'efface.
// Les lignes du jour (séance, activités) : 1 ligne, 2 lignes ; à partir de 3, une petite liste qu'on fait glisser.
const hstk = items => items.length ? `<div class="hstk hlist ${items.length > 2 ? 'more' : ''}">${items.join('')}</div>` : '';
function sessCard() {
  const p = prof(), prog = progOf(), t = today(); if (!prog?.sessions?.length) return '';
  const done = famLogsOn(t), row = famWeekPlan()[dow(t)], X = todayExtras(t, row);
  if (done.length) {
    return `<div class="card hero sessc hcard" id="todayCard"><div class="kick">${ic('check')} ${done.length > 1 ? 'Séances faites' : 'Séance faite'}</div>
      ${hstk([...done.slice().reverse().map(l => logPill(l)), ...X])}
      <p class="muted hfill">${esc(pickDay(['Bravo, c\'est dans la boîte. Repose-toi bien.', 'Séance faite : ton corps se renforce pendant le repos.', 'Bien joué ! Bois de l\'eau et mange des protéines.']))}</p></div>`;
  }
  const wk = famWeek(prog), reco = famReco(), flex = !(p.days || []).length;
  const sess = row.sess || famNextSess(prog);
  const force = UI.force === today();
  if (reco.v === 'rest' && !force) return `<div class="card hero sessc hcard" id="todayCard"><div class="kick">${ic('heart')} Repos</div><h2>On se soigne</h2><p class="muted">${esc(reco.why)}</p>${hstk(X)}<div class="duo hfill"><button class="btn sm gl" data-act="force">Faire une séance quand même</button></div></div>`;
  if (row.state !== 'today' && !flex && !force) {
    const next = famWeekPlan().find(r => r.state === 'next' && r.k > t) || famWeekPlan(dadd(monday(t), 7)).find(r => r.sess);
    return `<div class="card hero rest sessc hcard" id="todayCard"><div class="kick">${ic('moon')} Jour de repos</div><h2>Tes muscles se reconstruisent</h2>
      <p class="muted">${next ? `Prochaine séance ${esc(dIn(next.k))} · ${esc(next.sess?.name || '')}` : esc(pickDay(FAM_MSG.rest))}</p>${hstk(X)}
      <div class="duo hfill"><button class="btn sm wh" data-act="force">Faire ma séance aujourd'hui</button></div></div>`;
  }
  if (UI.verFor !== t + sess.id || !UI.ver) { UI.ver = reco.v === 'rest' ? 'express' : reco.v; UI.verFor = t + sess.id; }
  const DS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
  const bdg = [reco.missed ? `<span class="sb t">Rattrapage · ${DS[dow(reco.missed)]}</span>` : '', `<span class="sb">S${wk.n}/4${wk.deload ? ' allégée' : ''}</span>`].join('');
  const mus = String(sess.sub || '').split(' · ').join(', ');
  const sp = `<div class="pill one sesp" data-act="sess" data-id="${sess.id}" role="button" tabindex="0"><span class="lt"><b>${esc(sess.name)}</b><small>${esc(mus)}</small></span>${ic('chevR')}</div>`;
  return `<div class="card hero sessc hcard" id="todayCard">
    <div class="row sb hhead"><div class="kick" style="margin:0">${ic('dumb')} Séance à faire</div><div class="sbs">${X.length ? `<span class="sb">${1 + X.length} aujourd'hui</span>` : ''}${bdg}</div></div>
    ${hstk([sp, ...X])}
    <div class="hfill"><div class="seg">${['full', 'light', 'express'].map(v => `<button data-act="ver" data-v="${v}" class="${v === UI.ver ? 'on' : ''}">${FAM_VER[v]}<small>${u(famVerMin(sess, v, wk), 'min')}</small>${v === reco.v ? '<i class="reco" title="Conseillé"></i>' : ''}</button>`).join('')}<span class="knob"></span></div>
    <button class="btn go" data-act="start" data-id="${sess.id}">${ic('play', 'fill')} Commencer</button></div></div>`;
}
const pickDay = L => L[(Number(today().replace(/-/g, '')) % L.length)];
ACT.force = () => { UI.force = today(); UI.ver = null; renderTab(false); };
ACT.ver = t => { UI.ver = t.dataset.v; segMove(t); buzz(5); typeof tutoEv === 'function' && tutoEv('ver'); };
// La semaine en une carte : en haut Séances et Repas (même objectif que les flammes), dessous les 7 jours.
// La flamme « Semaine parfaite » ouvre les règles.
// La semaine parfaite : une petite bulle à côté de « Bonjour Oscar ». La flamme (grise, violette quand la semaine
// est parfaite) et la série : le nombre de semaines parfaites de suite. On la touche : les règles des flammes.
function perfBubble() {
  const t = today(); if (!famFoodDay(t)) return '';
  const perf = famPerfect(monday(t)) && famPerfOpen(monday(t)), ps = famPerfStreak();
  return `<button class="pfb ${perf ? 'on' : ''}" data-act="flames" aria-label="Semaine parfaite : ${ps} de suite. Voir les règles">${flameSvg(perf ? 'g' : 'off')}<b class="num">${ps}</b><span class="pft">${ps > 1 ? 'semaines parfaites' : 'semaine parfaite'}</span></button>`;
}
function weekCard() {
  const plan = famWeekPlan(), t = today(), mon = monday(t), done = famWeekDone(mon), need = famNeed(), food = !!famFoodDay(t), md = famMoveDays(mon);
  const fw = food ? famFoodWeek(mon) : 0, perf = food && famPerfect(mon) && famPerfOpen(mon), ps = food ? famPerfStreak() : 0, ws = famStreak(), fs = food ? famFoodStreak() : 0;
  // n sur g (g = objectif de séances, ou 7 jours pour les repas). La petite flamme devant se remplit jusqu'au minimum (need) : pleine = réussi.
  const obj = (k, n, g, lab, st, tab, nd) => `<button class="wob ${k}" data-act="tab" data-tab="${tab}"><b class="num">${miniFlame(k === 't' ? 's' : 'r', n / nd)}${fnum(Math.min(n, g))}<small>/${g}</small></b><span>${lab}${st ? `<em>${plural(st, 'semaine', 'semaines')} de suite</em>` : ''}</span><i style="--p:${Math.round(100 * Math.min(1, n / nd))}%"></i></button>`;
  // 7 jours centrés sur aujourd'hui : 3 avant, aujourd'hui au milieu, 3 après (même à cheval sur 2 semaines).
  // Plein = objectif réussi. Contour = à faire (séance prévue, repas à réussir). Gris = rien, ou raté.
  const k0 = dadd(t, -3), k6 = dadd(t, 3), rows = {}, mdw = famMoveDays(k0, k6);
  for (const m of new Set([monday(k0), monday(k6)])) for (const r of famWeekPlan(m)) rows[r.k] = r;
  const days = [...Array(7)].map((_, i) => {
    const k = dadd(k0, i), r = rows[k] || {}, fd = food && k <= t ? famFoodDay(k) : null; let c = 'wg';
    if (k === t) c += ' td';
    if (mdw[k]) c += ' s'; else if (r.state === 'missed') c += ' miss'; else if (k >= t && (r.state === 'today' || r.state === 'next')) c += ' plan';
    if (fd?.ok) c += ' r'; else if (food && k >= t) c += ' rp';
    return `<span class="${c}"><small>${DAYS_S[dow(k)].charAt(0)}</small><b>${dparse(k).getDate()}</b><em class="ms"></em>${food ? '<em class="mr"></em>' : ''}</span>`;
  }).join('');
  return `<div class="card flames wkc ${perf ? 'perf' : ''}"><div class="row sb wkh"><div class="kick" style="margin:0">Cette semaine</div>
      <button class="wpf" data-act="flames" aria-label="Voir les règles">${ic('info')}</button></div>
    <div class="wobs">${obj('t', done, Math.max(need, famGoal()), 'Séances', ws, 'train', need)}${food ? obj('f', fw, 7, 'Repas', fs, 'food', FAM_FOOD_NEED) : ''}</div>
    <button class="wgrid two" data-act="tab" data-tab="train" aria-label="Voir mes séances de la semaine">${days}</button>
    <p class="tiny muted wleg"><i class="s"></i>Séance${food ? '<i class="r"></i>Repas' : ''}<i class="o"></i>À faire</p></div>`;
}
// ---------- Les flammes : Objectif séances et Objectif repas (par semaine), et la double flamme (les deux le même jour) ----------
const FOOD_TXT = ['Semaine réussie pour ton objectif repas : ta flamme continue !', 'Objectif repas de la semaine atteint. Bien joué !', 'Une semaine de plus à bien manger. Bravo !'];
const WEEK_TXT = ['Semaine réussie : ta flamme Séances continue !', 'Objectif séances de la semaine atteint. Bravo !', 'Encore une semaine dans la boîte !'];
const flameSvg = (cls = '') => `<svg class="fsvg ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22.5a7 7 0 0 0 7-7c0-4.8-4.2-7-4.8-11.8-3.2 2.1-6.4 5.9-6.4 10.1-1.1-.6-1.7-1.7-1.9-3-1.1 1.5-1.9 3-1.9 4.7a7 7 0 0 0 8 7z"/><path class="in" d="M12 21a3.6 3.6 0 0 0 3.6-3.6c0-2.4-2-3.5-2.4-6-1.7 1.1-3.3 3-3.3 5.2-.6-.3-.9-.9-1-1.6-.6.8-1 1.6-1 2.5A3.6 3.6 0 0 0 12 21z"/></svg>`;
// Ce qu'il manque pour réussir la journée repas, en mots simples.
function famMissTxt(fd) {
  if (!fd) return '';
  const M = fd.miss || [], out = [], more = [], less = [];
  for (const [w, n] of M) {
    if (w === 'tick') out.push('cocher tes repas mangés');
    else if (w === 'w') out.push(`boire encore ${plural(n, 'verre', 'verres')} d'eau`);
    else if (w === 'p') more.push(u(n, 'g') + ' de protéines');
    else if (w === 'k') more.push(fbig(n) + NB + 'kcal');
    else if (w === 'c') more.push(u(n, 'g') + ' de glucides');
    else if (w === 'f') more.push(u(n, 'g') + ' de lipides');
    else if (w === 'po') less.push(u(n, 'g') + ' de protéines');
    else if (w === 'co') less.push(u(n, 'g') + ' de glucides');
    else if (w === 'fo') less.push(u(n, 'g') + ' de lipides');
  }
  if (more.length) out.push('encore ' + (more.length > 1 ? more.slice(0, -1).join(', ') + ' et ' + more.at(-1) : more[0]));
  if (less.length) out.push((less.length > 1 ? less.slice(0, -1).join(', ') + ' et ' + less.at(-1) : less[0]) + ' en moins');
  if (M.some(x => x[0] === 'over')) out.push('un peu moins de calories');
  return out.join(', ');
}
// La petite flamme d'un objectif : vide (contour), elle se remplit par le bas jusqu'à la part de l'objectif de la semaine.
// kind : s (séances, rouge), r (repas, vert), g (semaine parfaite, violet).
const miniFlame = (kind, lv, id = '') => `<span class="mfl ${kind}" ${id ? `id="${id}"` : ''} style="--lv:${Math.min(1, Math.max(0, lv)).toFixed(3)}">${flameSvg('o')}<span class="mfi">${flameSvg('f')}</span></span>`;
// La bande des 7 jours de la semaine (lundi à dimanche). Chaque jour gagné prend feu : des flammèches sortent du haut de la case.
// La flamme grandit jour après jour, avec le total de la semaine : petite au début, complète quand l'objectif est atteint,
// puis encore plus ardente. 7 niveaux : 1 à 3 avant l'objectif, 4 = objectif atteint, 5 à 7 au-delà. Tout repart à zéro le lundi.
// amt(d) : ce que le jour apporte (séances : 1 ou 0,5 ; repas : 1 si la journée est réussie). won(d) : la case est allumée.
const fireLv = (c, need) => c <= 0 ? 0 : c >= need ? Math.min(7, 4 + Math.floor(c - need)) : Math.min(3, Math.max(1, Math.ceil(3 * c / need)));
// La flamme d'un jour, comme le modèle d'Oscar : une forme ronde posée DERRIÈRE la case. Elle déborde un peu tout autour
// (un contour de feu) et, en haut, des langues de feu pointues qui bougent. C'est le même feu à chaque niveau, en plus gros :
// le feu est concentré au milieu, donc la flamme du milieu est la plus haute, celles des côtés plus basses.
// Niveau 1 : un petit feu · 4 : objectif atteint · 7 : le plus gros feu. Le cœur clair apparaît au niveau 2, le très clair au 5.
// Dessin de 50 sur 96 : la case occupe x 2 à 48, y 28 à 94 ; le haut du contour est à y = 26.
const FIRE_V = [[46, .2], [40, .5], [34, .28], [25, 1], [16, .28], [10, .5], [4, .2]];
const FIRE_LV = [null, ...[8, 12, 16, 20, 24, 28, 32].map((L, i) => ({L, v: FIRE_V, m: i >= 1, c: i >= 4}))];
const firePath = (v, L) => {
  const P = [[50, 40], ...v.map(([x, h]) => [x, 26 - h * L]), [0, 40]], f = n => n.toFixed(1);
  const pk = i => i > 0 && i < P.length - 1 && P[i][1] < P[i - 1][1] && P[i][1] < P[i + 1][1];
  let d = 'M17 96H33Q50 96 50 79V40';
  for (let i = 0; i < P.length - 1; i++) {
    const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], e = P[Math.min(P.length - 1, i + 2)];
    // Une pointe (plus haute que ses deux voisines) : poignées courtes, le bout devient pointu.
    const tb = pk(i) ? .3 : 1, tc = pk(i + 1) ? .3 : 1;
    d += `C${f(b[0] + tb * (c[0] - a[0]) / 6)} ${f(b[1] + tb * (c[1] - a[1]) / 6)} ${f(c[0] - tc * (e[0] - b[0]) / 6)} ${f(c[1] - tc * (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`;
  }
  return d + 'V79Q0 96 17 96Z';
};
// Le mouvement : chaque pointe bouge toute seule, à son rythme. Sa hauteur et sa place suivent 2 ou 3 vagues lentes de
// vitesses tirées au hasard (et différentes pour chaque pointe, chaque couche, chaque case) : les pointes ne montent jamais
// ensemble, et le trajet ne se répète pas. Calculé ~30 fois par seconde, seulement s'il y a des flammes à l'écran.
const fireSvg = lv => {
  const F = FIRE_LV[lv]; if (!F) return '';
  const layer = (cls, k, sx) => `<path class="${cls}" data-k="${k}" d="${firePath(F.v, F.L * k)}"${sx < 1 ? ` transform="translate(25 96) scale(${sx} 1) translate(-25 -96)"` : ''}/>`;
  return `<svg class="fire" data-lv="${lv}" viewBox="0 0 50 96" preserveAspectRatio="none" aria-hidden="true">${layer('o', 1, 1)}${F.m ? layer('m', .62, .7) : ''}${F.c ? layer('c', .32, .5) : ''}</svg>`;
};
const fireRnd = (a, b) => a + Math.random() * (b - a);
let fireRaf = 0, fireLast = 0;
function fireTick(now) {
  fireRaf = 0;
  const S = document.querySelectorAll('svg.fire');
  if (!S.length || RM.matches) return;
  if (now - fireLast > 30) {
    fireLast = now; const t = now / 1000;
    for (const svg of S) {
      const F = FIRE_LV[svg.dataset.lv]; if (!F) continue;
      for (const p of svg.querySelectorAll('path')) {
        // Les vitesses et les décalages de chaque pointe, tirés une fois au hasard.
        p._w ||= F.v.map(() => ({a: fireRnd(1.6, 3.2), b: fireRnd(3.4, 6), c: fireRnd(.9, 2.2), pa: fireRnd(0, 7), pb: fireRnd(0, 7), pc: fireRnd(0, 7), amp: fireRnd(.12, .22)}));
        const v = F.v.map(([x, h], i) => { const w = p._w[i], pk = h > .5 ? 1 : .45;
          return [x + 1.8 * pk * Math.sin(t * w.c + w.pc), h * (1 + pk * w.amp * (.65 * Math.sin(t * w.a + w.pa) + .35 * Math.sin(t * w.b + w.pb)))]; });
        p.setAttribute('d', firePath(v, F.L * Number(p.dataset.k)));
      }
    }
  }
  fireRaf = requestAnimationFrame(fireTick);
}
const fireGo = () => { if (!fireRaf) fireRaf = requestAnimationFrame(fireTick); };
function dayPick(mon, sel, act, won, kind, amt, need) {
  let c = 0;
  return `<div class="daypick ${kind}">${[0, 1, 2, 3, 4, 5, 6].map(i => {
    const d = dadd(mon, i), a = d <= today() ? Number(amt(d)) || 0 : 0; c += a; const w = won(d), lv = a ? fireLv(c, need) : 0;
    return `<button class="${d === sel ? 'on' : ''} ${w ? 'won' : ''} ${d === today() ? 'td' : ''}" data-act="${act}" data-k="${d}" data-lv="${lv}"><i class="dpf">${fireSvg(lv)}</i>${DAYS_S[i]}<b>${dparse(d).getDate()}</b></button>`;
  }).join('')}</div>`;
}
ACT.flames = () => {
  const p = prof(), goal = famGoal(), need = famNeed(goal), P = famProt(p), kc = famKcal(p, today()), food = !!famFoodDay(today()), [lo, hi] = famBand(kc?.goal);
  const r10 = x => fbig(Math.round(x / 10) * 10);
  sheet({title: 'Mes flammes', body: `<div class="frule s">${flameSvg('s')}<div><b>Objectif séances</b><p>Ta semaine est réussie à partir de <b>${plural(need, 'séance', 'séances')}</b>. C'est le chiffre affiché partout (ton programme en prévoit ${goal} : les 2/3 suffisent). Une séance compte si elle dure au moins <b>${famMinMin()} minutes</b> (les 3/4 du temps que tu as choisi). Séances, activités et sport comptent.</p></div></div>
    ${food ? `<div class="frule r">${flameSvg('r')}<div><b>Objectif repas</b><p>Un jour est réussi quand tes repas cochés restent entre le minimum et le maximum : protéines <b>${u(P.min, 'g')} à ${u(P.max, 'g')}</b>${kc ? `, glucides <b>${u(kc.carbMin, 'g')} à ${u(kc.carbMax, 'g')}</b>, lipides <b>${u(kc.fatMin, 'g')} à ${u(kc.fatMax, 'g')}</b>, et <b>${r10(kc.tgt * lo)} à ${r10(kc.tgt * hi)} kcal</b> aujourd'hui` : ''}. Ta semaine est réussie à partir de <b>${FAM_FOOD_NEED} jours réussis</b>.</p></div></div>
    <div class="frule g">${flameSvg('g')}<div><b>Semaine parfaite</b><p>Tes deux objectifs atteints la même semaine : séances et repas. Ta flamme devient violette.</p></div></div>` : '<p class="small muted">Coche tes repas dans l\'onglet Repas : tu gagnes aussi la flamme Repas et la semaine parfaite.</p>'}
    <p class="small muted" style="margin-top:12px">Chaque semaine réussie ajoute une flamme. Une semaine ratée, et la série repart de zéro : garde-la le plus longtemps possible !</p>`});
};
// Après chaque affichage : une flamme vient d'être gagnée ? On fête ça sur place (une seule fois), sans changer d'onglet.
const flameState = () => { const mon = monday(today()), food = !!famFoodDay(today()); return {mon, fw: food ? famFoodWeek(mon) : 0, sw: famWeekDone(mon), perf: food && famPerfect(mon)}; };
function flameCheck() {
  if (UI.screen !== 'main' || UI.live || UI.flying || $('.sh.on') || $('.fmom') || typeof TU !== 'undefined' && TU) return;
  const now = flameState(), key = 'fam:flw:' + now.mon, before = JSON.parse(localStorage.getItem(key) || 'null');
  localStorage.setItem(key, JSON.stringify(now));
  const seen = UI.liveSeen; UI.liveSeen = false;
  const steps = [], m0 = monday(today());
  const pm = [m0, dadd(m0, -7)].find(m => famPerfOpen(m) && famPerfect(m) && !localStorage.getItem('fam:perfseen:' + m));
  if (pm) { localStorage.setItem('fam:perfseen:' + pm, '1'); steps.push(perfMoment); }
  if (!before) { const bm = badgeCheck(); if (bm) steps.push(bm); steps.reduce((p, f) => p.then(f), Promise.resolve()); return; }
  if (now.fw > before.fw) steps.push(() => foodMoment(now.fw));
  else if (!seen && now.sw > before.sw && now.sw >= famNeed() && before.sw < famNeed()) { buzz([10, 40, 10]); toast(pickDay(WEEK_TXT)); }
  famPushSync();
  const bm = badgeCheck(); if (bm) steps.push(bm);
  steps.reduce((p, f) => p.then(f), Promise.resolve());
}
// Une journée repas réussie : la flamme verte se remplit, puis va se ranger à côté de « Aujourd'hui », et le jour s'allume.
function foodMoment(fw) {
  const big = fw === FAM_FOOD_NEED, k = UI.foodDay || today();
  const from = Math.max(0, fw - 1) / FAM_FOOD_NEED, to = Math.min(1, fw / FAM_FOOD_NEED);
  UI.fFly = {k, from}; if (UI.tab === 'food') renderTab(false);
  return new Promise(res => flameMoment({kind: 'r', title: big ? 'Objectif repas atteint !' : 'Journée repas réussie !',
    text: big ? 'Tes repas de la semaine sont réussis : ta flamme verte est complète.' : pickR(['Tes repas sont dans tes repères : bravo, c\'est comme ça qu\'on avance.', 'Une journée bien menée de A à Z. Ton corps te dit merci.', 'Protéines, glucides, lipides : tout est dans les clous. Bravo !']),
    n: Math.min(fw, FAM_FOOD_NEED), need: FAM_FOOD_NEED, big, btn: 'OK',
    onClose: r => flameFly('r', $('#fmini'), r, to, () => { UI.fFly = null; if (famFoodDay(k)?.ok) [$('.card.energy'), $(`.daypick.r [data-k="${k}"]`)].forEach(x => x?.classList.add('won', 'lit')); res(); })}));
}
// La semaine parfaite : la flamme violette, la grosse animation.
const perfMoment = () => new Promise(res => flameMoment({kind: 'g', label: 'Semaine parfaite', counter: 'Séances et repas', title: 'Semaine parfaite !',
  text: 'Tes deux objectifs de la semaine sont atteints. Ta flamme devient violette : garde-la la semaine prochaine.', n: 1, need: 1, big: true, btn: 'OK', onClose: () => res()}));
function tToday() {
  const p = prof(), t = today(), parts = [];
  // Le message d'Oscar, le nouveau programme, la séance manquée : une fenêtre qui s'ouvre une fois, pas une carte
  // en plus (l'accueil garde toujours la même place).
  const coach = FS.list('msg').filter(m => m.from === 'coach' && !m.read).sort((a, b) => (a.at || 0) - (b.at || 0)), pops = [];
  if (coach.length) { const m = coach.at(-1); pops.push(['msg' + (m.id || m.at), `Message d'Oscar${coach.length > 1 ? ` (${coach.length})` : ''}`, `<p>${esc(m.text)}</p>`, `<div class="duo"><button class="btn soft" data-act="msg-read">Lu</button><button class="btn ghost" data-act="msgs">Répondre</button></div>`]); }
  const prog = progOf();
  if (prog?.by === 'coach' && !prog.seen) pops.push(['prog' + prog.name, 'Oscar a préparé ton programme', `<p class="small muted">${esc(prog.name)} · ${plural(prog.sessions.length, 'séance', 'séances')}${prog.note ? ' · ' + esc(prog.note) : ''}</p>`, '<button class="btn go" data-act="prog-seen">Voir</button>']);
  const missed = famMissed();
  if (missed && !famLogsOn(t).length && !FS.get('flag', 'missedok-' + missed) && !FS.get('flag', 'missed-' + missed)) pops.push(['miss' + missed, `Séance de ${DAYS[dow(missed)]} manquée ?`, '<p class="small">Pas grave. Aujourd\'hui, on la fait en version allégée : tu gardes le rythme, sans rien doubler.</p>', `<div class="duo"><button class="btn go" data-act="missed-ok" data-k="${missed}">D'accord</button><button class="btn ghost" data-act="missed-skip" data-k="${missed}">Non, on la passe</button></div>`]);
  // Pas encore de prénom (ou « Maman », « Papa »…) : une petite fenêtre le demande, l'accueil reste fixe.
  if (!famFirst()) pops.push(['name', 'Ton prénom ?', '<p class="small muted">Pour te dire bonjour.</p><input class="inp" maxlength="30" autocomplete="given-name" aria-label="Ton prénom" placeholder="Ex. : Émilie" style="margin-top:10px">', '<button class="btn" data-act="name-pop">Enregistrer</button>']);
  homePops(pops);
  parts.push(checkCard());
  parts.push(sessCard());
  parts.push(weekCard());
  return [famFirst() ? `Bonjour ${esc(famFirst())}` : 'Bonjour', parts.join('')];
}
function homePops(pops) {
  const seen = UI.popSeen ||= {}, next = pops.find(x => !seen[x[0]]); if (!next) return;
  clearTimeout(UI.popT); UI.popT = setTimeout(() => {
    if (UI.tab !== 'today' || UI.screen !== 'main' || $('.sh.on') || $('.fmom') || seen[next[0]]) return;
    seen[next[0]] = true;
    const o = sheet({title: next[1], body: next[2], foot: next[3]});
    o.sh.addEventListener('click', e => { if (e.target.closest('[data-act]')) setTimeout(() => o.close(), 0); });
  }, 1400);
}
ACT['inst-hide'] = () => { localStorage.setItem('fam:insthide', String(Date.now())); renderTab(false); };
ACT['missed-ok'] = t => FS.put('flag', 'missedok-' + t.dataset.k, {at: Date.now()});
ACT['missed-skip'] = t => { FS.put('flag', 'missed-' + t.dataset.k, {at: Date.now()}); UI.ver = null; toast('C\'est noté : on repart sur ton programme normal.'); };
ACT['prog-seen'] = () => { const pr = progOf(); FS.put('prog', 'main', {...pr, seen: true}); UI.tab = 'train'; renderTab(true); };
ACT['sport-log'] = () => {
  const sp = prof().sport?.kind; let min = 60, rpe = 6;
  const o = sheet({title: sportName(sp), body: `<p class="small muted">Combien de temps ?</p><div class="sg" id="spm">${[30, 45, 60, 90, 120].map(m => `<button class="${m === min ? 'on' : ''}" data-m="${m}">${m}<small>min</small></button>`).join('')}</div>
    <p class="small muted" style="margin-top:8px">C'était dur comment ?</p><div class="sg" id="spr">${[[3, 'Facile'], [5, 'Moyen'], [7, 'Dur'], [9, 'Très dur']].map(([v, l]) => `<button class="${v === rpe ? 'on' : ''}" data-r="${v}">${l}</button>`).join('')}</div>`,
    foot: '<button class="btn" data-ok>Enregistrer</button>'});
  o.sh.querySelector('#spm').onclick = e => { const b = e.target.closest('[data-m]'); if (!b) return; min = Number(b.dataset.m); buzz(5); $$('#spm button', o.sh).forEach(c => c.classList.toggle('on', c === b)); };
  o.sh.querySelector('#spr').onclick = e => { const b = e.target.closest('[data-r]'); if (!b) return; rpe = Number(b.dataset.r); buzz(5); $$('#spr button', o.sh).forEach(c => c.classList.toggle('on', c === b)); };
  o.sh.querySelector('[data-ok]').onclick = () => { FS.put('sport', today() + '-' + sp, {date: today(), kind: sp, min, rpe, at: Date.now()}); o.close(); buzz(15); toast('Bien joué ! ' + sportName(sp) + ' notée.'); };
};

// ---------- Messages avec Oscar ----------
ACT['msg-read'] = () => { for (const m of FS.list('msg')) if (m.from === 'coach' && !m.read) { const {id, ...d} = m; FS.put('msg', id, {...d, read: true}); } };
ACT.msgs = () => {
  ACT['msg-read']();
  const L = FS.list('msg').sort((a, b) => (a.at || 0) - (b.at || 0));
  const o = sheet({title: 'Oscar', body: `<div class="stack" id="thread">${L.length ? L.map(m => `<div style="align-self:${m.from === 'coach' ? 'flex-start' : 'flex-end'};max-width:85%;padding:10px 14px;border-radius:18px;background:${m.from === 'coach' ? 'var(--card2)' : 'var(--btn)'};color:${m.from === 'coach' ? 'var(--ink)' : 'var(--btnInk)'}"><p style="white-space:pre-wrap">${esc(m.text)}</p><small style="opacity:.6;font-size:.72rem">${m.at ? esc(drel(dkey(new Date(m.at)))) : ''}</small></div>`).join('') : '<p class="muted">Écris à Oscar : une question, une douleur, une envie de changer un exercice.</p>'}</div>`,
    foot: `<textarea class="inp" id="msgT" rows="2" maxlength="600" placeholder="Ton message" style="padding:12px 16px;min-height:0;resize:none"></textarea><button class="btn" data-send>${ic('send')} Envoyer</button>${FamAcc.cur()?.local ? '<p class="tiny muted">Ton compte est sur ce téléphone : Oscar lira ton message quand la synchro sera activée.</p>' : ''}`});
  o.sh.querySelector('[data-send]').onclick = () => { const v = $('#msgT', o.sh).value.trim(); if (!v) return; FS.put('msg', famId(), {from: 'me', text: v, at: Date.now()}); o.close(); toast('Message envoyé à Oscar'); };
};

// ---------- Mon planning : ajouter ou enlever une activité ----------
// Une activité du planning (vélo, marche…) : on la touche pour la noter faite, l'enlever ce jour-là, ou arrêter chaque semaine.
// Une séance créée par la personne : la même couleur que les autres, avec juste la petite icône « personne ».
const sessBadge = s => `<span class="badge t" ${s?.mine ? 'title="Ma séance"' : ''}>${s?.mine ? ic('user') : esc(s?.id || '')}</span>`;
const mineMark = s => s?.mine ? `<span class="mk" title="Ma séance">${ic('user')}</span>` : '';
const DAYS_P = ['lundis', 'mardis', 'mercredis', 'jeudis', 'vendredis', 'samedis', 'dimanches'];
const agWhen = a => a.rep ? 'Chaque ' + (a.days || []).slice().sort().map(d => DAYS[d]).join(', ') : 'Une fois';
// Un bloc du planning (marche, boxe, vélo…). Aujourd'hui ou plus tard : on le touche pour le poser sur un autre jour
// (le bouton « Voir » donne le détail). Dans le passé : on le touche pour le détail.
const pkBtn = (pid, k, name = '') => `<button class="pkb" data-act="pick" data-pid="${pid}" data-from="${k}" data-name="${esc(name)}" aria-label="Placer sur un autre jour">${ic('cal')}</button>`;
const agPill = (a, k, t, noPk) => `<div class="pill ag ${k < t ? 'past' : ''}" data-act="ag" data-id="${a.id}" data-k="${k}" role="button" tabindex="0"><span class="badge r">${ic(EXF[a.ex]?.act ? 'heart' : 'bolt')}</span><span class="lt"><b>${esc(a.n)}</b><small>${famDur(a.sec)}${a.rpe ? ' · intensité ' + a.rpe + '/10' : ''}${a.rep ? ' · ' + esc(agWhen(a).toLowerCase()) : ''}${k < t ? ' · pas notée' : ''}</small></span>${k >= t && !noPk ? pkBtn('ag:' + a.id, k, a.n) : ic('chevR')}</div>`;
// Poser un bloc du planning sur un autre jour. Une fois : il change de jour. Chaque semaine : seul ce jour-là bouge
// (il est sauté, et une fois est ajoutée au nouveau jour). Le sport du questionnaire : pareil.
function famMoveItem(id, to, from) {
  if (id.startsWith('ag:')) {
    const aid = id.slice(3), a = FS.get('agenda', aid); if (!a) return;
    if (!a.rep) FS.put('agenda', aid, {...a, date: to});
    else { FS.put('agenda', aid, {...a, skip: [...new Set([...(a.skip || []), from])]}); const {id: _i, skip: _s, days: _d, from: _f, until: _u, ...b} = a; FS.put('agenda', famId(), {...b, rep: false, date: to, at: Date.now()}); }
    return a.n;
  }
  if (id === 'sp') {
    const sp = prof().sport; if (!sp?.kind) return;
    FS.put('flag', 'spskip-' + from, {at: Date.now()});
    FS.put('agenda', famId(), {n: sportName(sp.kind), ex: null, sec: (Number(sp.min) || 60) * 60, rep: false, date: to, at: Date.now()});
    return sportName(sp.kind);
  }
}
// La durée et l'intensité d'une activité : simple, pour tout le monde. La durée en quelques touches, l'intensité sur 10
// (1 = très facile, 10 = à fond), pendant toute l'activité. Pas d'allure ni de chiffres compliqués.
const EFF_LAB = ['', 'Très facile', 'Très facile', 'Facile', 'Facile', 'Moyen', 'Moyen', 'Dur', 'Dur', 'Très dur', 'À fond'];
const effortHtml = (sec, rpe) => `<div class="effc"><p class="kick">${ic('clock')} Durée</p>
    <div class="effd"><button class="iconbtn" data-dd="-15" aria-label="15 minutes de moins">${ic('minus')}</button><b class="num" id="effD">${famDur(sec || 1800)}</b><button class="iconbtn" data-dd="15" aria-label="15 minutes de plus">${ic('plus')}</button></div>
    <p class="kick" style="margin-top:12px">${ic('bolt')} Intensité sur 10</p>
    <div class="effr" id="effR">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(v => `<button class="${v === rpe ? 'on' : ''}" data-rp="${v}" aria-label="Intensité ${v} sur 10">${v}</button>`).join('')}</div>
    <p class="tiny muted" id="effL">${rpe ? EFF_LAB[rpe] : '1 : très facile · 10 : à fond'}</p></div>`;
function effortWire(o, sec0, rpe0, save) {
  let sec = Number(sec0) || 1800, rpe = rpe0 || null;
  o.sh.addEventListener('click', e => {
    const d = e.target.closest('[data-dd]'); if (d) { sec = clamp(sec + Number(d.dataset.dd) * 60, 300, 6 * 3600); o.sh.querySelector('#effD').textContent = famDur(sec); buzz(4); save(sec, rpe); return; }
    const r = e.target.closest('[data-rp]'); if (r) { rpe = Number(r.dataset.rp); $$('#effR button', o.sh).forEach(b => b.classList.toggle('on', b === r)); o.sh.querySelector('#effL').textContent = EFF_LAB[rpe]; buzz(5); save(sec, rpe); }
  });
}
function agLog(a, k) {
  const id = famId(), sec = Number(a.sec) || 1800;
  FS.put('log', id, {date: k, at: new Date().toTimeString().slice(0, 5), sid: 'act', name: a.n, v: 'full', min: Math.max(1, Math.round(sec / 60)), quick: true, ...(a.rpe ? {rpe: a.rpe} : {}),
    items: [{ex: a.ex || 'a_marche', t: {sets: 1, reps: [sec, sec], rir: null}, sets: [{kg: 0, reps: sec, rir: null, done: true}]}], records: [], ton: 0});
}
ACT.ag = (t, e) => {
  e?.stopPropagation();
  const a0 = FS.get('agenda', t.dataset.id), k = t.dataset.k, tt = today(); if (!a0) return;
  const {id: _x, ...a} = a0;
  const full = {...a, id: t.dataset.id}, wd = DAYS[dow(k)];
  const o = sheet({title: esc(a.n), body: `<div class="agsum"><span>${ic('cal')}<b>${esc(dlong(k).replace(/^./, c => c.toUpperCase()))}</b></span><span>${ic('spark')}<b>${esc(agWhen(a))}</b></span></div>
    ${effortHtml(a.sec, a.rpe)}
    <div class="agbtns">
      ${k <= tt ? `<button class="btn go" data-done>${ic('check')} C'est fait</button>` : ''}
      <button class="btn soft" data-one>${ic('close')} ${a.rep ? `Enlever seulement ${k === tt ? 'aujourd\'hui' : 'ce ' + wd}` : 'Enlever du planning'}</button>
      ${a.rep ? `<button class="btn ghost" data-all>${ic('trash')} Arrêter${(a.days || []).length > 1 ? ' les ' + esc(DAYS_P[dow(k)]) : ' chaque semaine'}</button>` : ''}
    </div>
    <p class="tiny muted">${a.rep ? 'Enlever un seul jour ne change pas les autres semaines.' : ''}</p>`});
  effortWire(o, a.sec, a.rpe, (sec, rpe) => { a.sec = sec; a.rpe = rpe; full.sec = sec; full.rpe = rpe; FS.put('agenda', full.id, {...a}); });
  o.sh.addEventListener('click', ev => {
    if (ev.target.closest('[data-done]')) { agLog(full, k); o.close(); buzz([20, 40, 20]); toast(`${a.n} : c'est noté. Bravo !`); return; }
    if (ev.target.closest('[data-one]')) {
      const old = {...a};
      if (a.rep) FS.put('agenda', full.id, {...a, skip: [...new Set([...(a.skip || []), k])]}); else FS.del('agenda', full.id);
      o.close(); buzz(10); toastUndo(a.rep ? `Enlevé pour ${k === tt ? 'aujourd\'hui' : 'ce ' + wd}` : 'Enlevé du planning', () => FS.put('agenda', full.id, old)); return;
    }
    if (ev.target.closest('[data-all]')) {
      const old = {...a}, w = dow(k), days = (a.days || []).filter(d => d !== w), stop = dadd(k, -1);
      // Un seul jour dans la semaine : on arrête à partir de ce jour (le passé reste). Plusieurs : on retire juste ce jour-là.
      // Le passé ne bouge pas : l'ancienne règle s'arrête la veille ; s'il reste des jours, une nouvelle règle repart de ce jour.
      let nid = null;
      if (stop < (a.from || k)) FS.del('agenda', full.id); else FS.put('agenda', full.id, {...a, until: stop});
      if (days.length) { nid = famId(); FS.put('agenda', nid, {...a, days, from: k, until: a.until && a.until >= k ? a.until : undefined, skip: (a.skip || []).filter(x => x >= k), at: a.at}); }
      o.close(); buzz(12); toastUndo(days.length ? `Plus de ${a.n.toLowerCase()} le ${wd}` : `${a.n} : arrêté`, () => { if (nid) FS.del('agenda', nid); FS.put('agenda', full.id, old); });
    }
  });
};
// Le sport du questionnaire (boxe, foot…) : on peut le sauter un jour, ou retirer ce jour de la semaine.
ACT['sp-day'] = (t, e) => {
  e?.stopPropagation();
  const k = t.dataset.k, tt = today(), sp = prof().sport, wd = DAYS[dow(k)]; if (!sp?.kind) return;
  const o = sheet({title: esc(sportName(sp.kind)), body: `<div class="agsum"><span>${ic('cal')}<b>${esc(dlong(k).replace(/^./, c => c.toUpperCase()))}</b></span><span>${ic('spark')}<b>Chaque ${esc((sp.days || []).slice().sort().map(d => DAYS[d]).join(', '))}</b></span></div>
    <div class="agbtns">${k === tt ? `<button class="btn go" data-done>${ic('check')} C'est fait</button>` : ''}
    <button class="btn soft" data-one>${ic('close')} Pas ${k === tt ? 'aujourd\'hui' : 'ce ' + wd}</button>
    <button class="btn ghost" data-all>${ic('trash')} Plus le ${wd}</button></div>`});
  o.sh.addEventListener('click', ev => {
    if (ev.target.closest('[data-done]')) { o.close(); return ACT['sport-log'](); }
    if (ev.target.closest('[data-one]')) { FS.put('flag', 'spskip-' + k, {at: Date.now()}); o.close(); buzz(10); toastUndo(`${sportName(sp.kind)} enlevé pour ${k === tt ? 'aujourd\'hui' : 'ce ' + wd}`, () => FS.del('flag', 'spskip-' + k)); return; }
    if (ev.target.closest('[data-all]')) { const p = prof(), old = p.sport; FS.put('profile', 'main', {...p, sport: {...old, days: (old.days || []).filter(d => d !== dow(k))}}); o.close(); buzz(12); toastUndo(`Plus de ${sportName(sp.kind).toLowerCase()} le ${wd}`, () => FS.put('profile', 'main', {...prof(), sport: old})); }
  });
};
// Le bouton + d'un jour : quelque chose de rapide. Les activités par onglets (favoris en haut, avec l'étoile),
// une durée pour le cardio ; la muscu ouvre une séance du programme ou un exercice rapide (séries, répétitions, charge).
const famActFav = () => { const d = SRC.get('flag', 'actfav'); return (d?.ids || FAM_FAV0).filter(id => id === 'muscu' || (EXF[id]?.act && !EXF[id].hide)); };
const MUSCU = {id: 'muscu', n: 'Musculation', cat: 'renfo', sub: 'Créer une séance, ou une de ton programme', kw: 'musculation muscu salle fitness poids halteres'};
const actItem = id => id === 'muscu' ? MUSCU : EXF[id];
const FAM_ACT_ALL = () => [MUSCU, ...FAM_ACT.filter(r => !r[6]).map(r => EXF[r[0]])];
function famActSearch(q) {
  const W = fold(q).split(/\s+/).filter(Boolean); if (!W.length) return [];
  return FAM_ACT_ALL().map(a => { const n = fold(a.n), hay = n + ' ' + fold(a.kw || ''); return W.every(w => hay.includes(w)) ? [a, n.startsWith(W[0]) ? 0 : 1] : null; }).filter(Boolean).sort((x, y) => x[1] - y[1]).map(x => x[0]);
}
// Le choix d'un exercice (créer une séance, exercice rapide) : une recherche, 5 bulles (bas, centre, haut du corps, cardio, tout), la liste.
const exFind = (q, reg) => q.trim() ? famSearchEx(q).filter(e => !e.act) : famAllEx().filter(e => !e.act && (reg === 'all' || famReg(e) === reg));
const exPickHtml = (q, reg, attr) => { const L = exFind(q, reg); return `<div class="srch">${ic('search')}<input type="search" data-exq placeholder="Chercher un exercice" autocomplete="off" enterkeyhint="search" value="${esc(q)}" aria-label="Chercher un exercice"></div>
  <div class="ctabs ${q.trim() ? 'hide' : ''}" data-exg style="margin-top:10px">${FAM_REG.map(g => `<button class="${g[0] === reg ? 'on' : ''}" data-g="${g[0]}">${g[1]}</button>`).join('')}</div>
  <div class="list pkl" data-exr>${exListHtml(L, q, attr)}</div>`; };
const exListHtml = (L, q, attr) => L.length ? L.map(e => exRow(e, attr)).join('') : `<p class="small muted" style="padding:12px 2px">Rien trouvé pour « ${esc(q)} ».</p>`;
ACT['ag-add'] = (t, e) => {
  e?.stopPropagation();
  const k0 = t.dataset.k || today(), tt = today(), prog = progOf(), wd = k0 === tt ? 'aujourd\'hui' : 'ce ' + DAYS[dow(k0)];
  let cat = 'fav', q = '', pick = null, sec = 1800, du = 'min', rep = false, days = [dow(k0)], reg = 'bas', xq = '', qx = null, qs = 3, qr = 10, qkg = '', walk = null;
  const star = id => `<button class="astar ${famActFav().includes(id) ? 'on' : ''}" data-star="${id}" aria-label="Favori">${ic('star')}</button>`;
  const row = (a, i) => `<div class="li arow" style="animation-delay:${Math.min(i, 12) * 22}ms"><button class="apick" data-ap="${a.id}"><span class="lt"><b>${esc(a.n)}</b>${a.sub ? `<small>${esc(a.sub)}</small>` : ''}</span></button>${star(a.id)}</div>`;
  const listHtml = () => {
    if (q.trim()) { const L = famActSearch(q); return L.length ? L.map(row).join('') : `<p class="small muted" style="padding:12px 2px">Rien trouvé pour « ${esc(q)} ».</p>`; }
    const L = cat === 'fav' ? famActFav().map(actItem).filter(Boolean) : FAM_ACT_ALL().filter(a => cat === 'all' || a.cat === cat);
    return L.length ? L.map(row).join('') : '<p class="small muted" style="padding:12px 2px">Touche l\'étoile d\'une activité pour la retrouver ici.</p>';
  };
  const sessRows = () => { const S = [...(prog?.sessions || []), ...famMine()]; return S.map(s => `<button class="li" data-place="${s.id}">${sessBadge(s)}<span class="lt"><b>${esc(s.name)}</b><small>${esc(s.sub || '')}</small></span>${ic('plus')}</button>`).join(''); };
  const qxHtml = () => {
    const x = EXF[qx], sx = x.unit === 's';
    return `<div class="pickd"><button class="exn" data-act="exinfo" data-ex="${x.id}"><b>${esc(x.n)}</b>${ic('info')}</button></div>
      <div class="qxs"><span class="stp"><button data-qx="s" data-d="-1" aria-label="Moins">${ic('minus')}</button><i>${qs}${NB}${qs > 1 ? 'séries' : 'série'}</i><button data-qx="s" data-d="1" aria-label="Plus">${ic('plus')}</button></span>
      <span class="stp"><button data-qx="r" data-d="-1" aria-label="Moins">${ic('minus')}</button><i>${sx ? famDur(qr) : qr + NB + 'rép.'}</i><button data-qx="r" data-d="1" aria-label="Plus">${ic('plus')}</button></span></div>
      ${sx || x.eq.every(q2 => q2 === 'pdc') ? '' : `<div class="field" style="margin-top:12px"><label for="qkg">Charge (facultatif)</label><span class="durf"><input class="inp" id="qkg" inputmode="decimal" placeholder="kg" value="${esc(qkg)}"><span class="unit">kg</span></span></div>`}`;
  };
  const body = () => {
    if (!pick) return `<div class="srch">${ic('search')}<input type="search" id="aqs" placeholder="Chercher : vélo, foot, natation…" autocomplete="off" enterkeyhint="search" value="${esc(q)}" aria-label="Chercher une activité"></div>
      <div class="ctabs ${q.trim() ? 'hide' : ''}" id="acat" style="margin-top:10px">${FAM_CATS.map(([c, l]) => `<button class="${c === cat ? 'on' : ''}" data-cat="${c}">${l}</button>`).join('')}</div><div class="list pkl" id="al">${listHtml()}</div>`;
    if (pick.id === 'muscu') {
      if (qx) return qxHtml();
      const canP = k0 >= tt && (prog?.sessions?.length || famMine().length);
      return `<button class="btn soft wide mknew" data-mknew>${ic('plus')} Créer une séance</button>
        ${canP ? `<p class="kick" style="margin-top:16px">Une séance de mon programme</p><div class="list">${sessRows()}</div>` : ''}
        ${k0 <= tt ? `<p class="kick" style="margin-top:16px">Un exercice rapide, déjà fait</p>${exPickHtml(xq, reg, 'data-qp')}` : ''}`;
    }
    const W = pick.id === 'a_marche';
    return `${W ? `<p class="kick">Intensité <small class="muted" style="font-weight:500;text-transform:none;letter-spacing:0">· si tu veux</small></p><div class="sg" id="awk">${FAM_WALK.map(([id, l]) => `<button class="${walk === id ? 'on' : ''}" data-walk="${id}">${l}</button>`).join('')}</div>` : ''}
      <p class="kick" style="margin-top:${W ? 14 : 0}px">Combien de temps ?</p>${durField(sec, du, '')}
      <div class="sg" id="aq" style="margin-top:8px">${[[900, '15 min'], [1800, '30 min'], [2700, '45 min'], [3600, '1 h'], [5400, '1 h 30']].map(([v, l]) => `<button class="${v === sec ? 'on' : ''}" data-q="${v}">${l}</button>`).join('')}</div>
      <p class="kick" style="margin-top:14px">Quand ?</p>
      <div class="sg" id="arep"><button class="${rep ? '' : 'on'}" data-rep="0">Seulement ${wd}</button><button class="${rep ? 'on' : ''}" data-rep="1">Toutes les semaines</button></div>
      <div class="agdays ${rep ? 'on' : ''}" id="awd">${DAYS_S.map((d, i) => `<button class="${days.includes(i) ? 'on' : ''}" data-wd="${i}" aria-label="${DAYS[i]}">${d}</button>`).join('')}</div>`;
  };
  const title = () => pick ? esc(pick.n) : `Ajouter · ${esc(k0 === tt ? 'aujourd\'hui' : dlong(k0))}`;
  const foot = () => !pick ? '' : pick.id === 'muscu' ? (qx ? '<button class="btn go" data-ok>C\'est fait</button>' : '') : '<button class="btn go" data-ok>Ajouter au planning</button>';
  const o = sheet({title: title(), cls: 'tall', body: body(), foot: '<div id="afoot"></div>'});
  const okSync = () => { const ok = o.sh.querySelector('[data-ok]'); if (ok && pick?.act) ok.disabled = !(sec > 0) || (rep && !days.length); };
  const re = (fwd) => {
    o.sh.querySelector('.sh-h h2').innerHTML = title(); o.sh.querySelector('#afoot').innerHTML = foot();
    const b = o.sh.querySelector('.sh-b'); b.innerHTML = body(); b.scrollTop = 0;
    b.classList.remove('slin', 'slback'); void b.offsetWidth; b.classList.add(fwd === false ? 'slback' : 'slin'); okSync();
  };
  // La croix revient d'un cran (l'exercice, puis la liste des activités) ; sur la liste, elle ferme.
  o.sh.querySelector('[data-x]').onclick = () => { if (qx) { qx = null; buzz(5); return re(false); } if (pick) { pick = null; walk = null; buzz(5); return re(false); } o.close(); };
  o.sh.addEventListener('input', ev => {
    if (ev.target.id === 'aqs') { q = ev.target.value; o.sh.querySelector('#acat').classList.toggle('hide', !!q.trim()); o.sh.querySelector('#al').innerHTML = listHtml(); return; }
    if (ev.target.matches('[data-exq]')) { xq = ev.target.value; o.sh.querySelector('[data-exg]').classList.toggle('hide', !!xq.trim()); o.sh.querySelector('[data-exr]').innerHTML = exListHtml(exFind(xq, reg), xq, 'data-qp'); return; }
    if (ev.target.matches('[data-dv]')) { const v = durSec(ev.target.value, du); sec = v; okSync(); $$('#aq button', o.sh).forEach(c => c.classList.toggle('on', Number(c.dataset.q) === v)); }
    if (ev.target.id === 'qkg') qkg = ev.target.value;
  });
  o.sh.addEventListener('click', ev => {
    if (ev.target.closest('[data-act]')) return;
    const st = ev.target.closest('[data-star]');
    if (st) {
      const id = st.dataset.star, F = famActFav(), on = !F.includes(id); FS.put('flag', 'actfav', {ids: on ? [...F, id] : F.filter(x => x !== id), at: Date.now()});
      st.classList.toggle('on', on); st.classList.remove('pop'); void st.offsetWidth; st.classList.add('pop'); buzz(8);
      if (!on && cat === 'fav' && !q.trim()) { const r = st.closest('.arow'); r?.classList.add('out'); setTimeout(() => { const l = o.sh.querySelector('#al'); if (l && !pick) l.innerHTML = listHtml(); }, RM.matches ? 0 : 260); }
      return;
    }
    const c = ev.target.closest('[data-cat]'); if (c) { cat = c.dataset.cat; $$('#acat button', o.sh).forEach(x => x.classList.toggle('on', x === c)); o.sh.querySelector('#al').innerHTML = listHtml(); buzz(4); return; }
    const p = ev.target.closest('[data-ap]'); if (p) { pick = actItem(p.dataset.ap); walk = null; buzz(8); return re(); }
    if (ev.target.closest('[data-mknew]')) { o.close(); buzz(8); return famEditor({id: '', name: '', items: [], day: k0 >= tt ? k0 : null}); }
    const pl = ev.target.closest('[data-place]'); if (pl) { const sid = pl.dataset.place, S = famSess(sid); famPlace(sid, k0); o.close(); buzz([12, 30, 12]); toast(`${S?.name || 'Séance'} : ${wd}`); return; }
    const g = ev.target.closest('[data-g]'); if (g) { reg = g.dataset.g; $$('[data-exg] button', o.sh).forEach(x => x.classList.toggle('on', x === g)); o.sh.querySelector('[data-exr]').innerHTML = exListHtml(exFind(xq, reg), xq, 'data-qp'); buzz(4); return; }
    const qp = ev.target.closest('[data-qp]'); if (qp) { qx = qp.dataset.qp; const x = EXF[qx]; qr = x.unit === 's' ? 30 : 10; qs = 3; qkg = ''; buzz(8); return re(); }
    const wk = ev.target.closest('[data-walk]'); if (wk) { walk = walk === wk.dataset.walk ? null : wk.dataset.walk; $$('#awk button', o.sh).forEach(x => x.classList.toggle('on', x.dataset.walk === walk)); buzz(5); return; }
    const qb = ev.target.closest('[data-qx]');
    if (qb) { const d = Number(qb.dataset.d), sx = EXF[qx].unit === 's'; if (qb.dataset.qx === 's') qs = clamp(qs + d, 1, 10); else qr = clamp(qr + d * (sx ? 5 : 1), sx ? 5 : 1, sx ? 600 : 100); buzz(4); const k = o.sh.querySelector('#qkg')?.value; if (k != null) qkg = k; o.sh.querySelector('.sh-b').innerHTML = body(); return; }
    const d = ev.target.closest('[data-du]'); if (d) { du = d.dataset.du; const v = durSec(o.sh.querySelector('[data-dv]').value, du); if (v > 0) sec = v; buzz(5); return re(); }
    const qq = ev.target.closest('[data-q]'); if (qq) { sec = Number(qq.dataset.q); du = durBest(sec); buzz(5); return re(); }
    const r = ev.target.closest('[data-rep]'); if (r) { rep = r.dataset.rep === '1'; buzz(5); $$('#arep button', o.sh).forEach(x => x.classList.toggle('on', x === r)); o.sh.querySelector('#awd').classList.toggle('on', rep); okSync(); return; }
    const w = ev.target.closest('[data-wd]'); if (w) { const i = Number(w.dataset.wd); days = days.includes(i) ? days.filter(x => x !== i) : [...days, i].sort(); w.classList.toggle('on', days.includes(i)); buzz(5); okSync(); return; }
    if (!ev.target.closest('[data-ok]')) return;
    if (qx) {
      const x = EXF[qx], kg = Number(String(qkg).replace(',', '.')) || 0, id = famId(), sets = [...Array(qs)].map(() => ({kg, reps: qr, rir: null, done: true}));
      FS.put('log', id, {date: k0, at: new Date().toTimeString().slice(0, 5), sid: 'ex', name: x.n, v: 'full', min: Math.max(2, Math.round(qs * ((x.unit === 's' ? qr : qr * 4) + 75) / 60)), quick: true,
        items: [{ex: qx, t: {sets: qs, reps: [qr, qr], rir: null}, sets}], records: [], ton: kg * qr * qs});
      o.close(); buzz([20, 40, 20]); toast(`${x.n} : c'est noté. Bravo !`); return;
    }
    if (!pick || !(sec > 0) || (rep && !days.length)) return;
    const ex = walk || pick.id, n = walk && walk !== 'a_marche' ? EXF[walk].n : pick.n;
    FS.put('agenda', famId(), rep ? {n, ex, sec, rep: true, days, from: k0, skip: [], at: Date.now()} : {n, ex, sec, rep: false, date: k0, at: Date.now()});
    o.close(); buzz([12, 30, 12]);
    toast(rep ? `${n} : chaque ${days.map(d2 => DAYS[d2]).join(', ')}` : `${n} ajouté ${wd}`);
  });
};
// ---------- Placer une séance ou une activité sur un jour : on la touche, puis on touche un jour ----------
// La page devient floue, sauf « Mon planning ». Ce qu'on a touché flotte juste au-dessus du planning.
// On touche un jour : elle s'y pose toute seule, avec une animation. Toucher le flou (ou « retour ») annule.
const PLC = {};
const plcItem = id => /^(ag:|sp$)/.test(id);
ACT.pick = (t, e) => {
  e?.stopPropagation();
  if (PLC.on || !$('#planCard')) return;
  const id = t.dataset.pid, from = t.dataset.from || null, S = plcItem(id) ? null : famSess(id);
  const name = S?.name || t.dataset.name || '';
  const src = t.getBoundingClientRect();
  Object.assign(PLC, {on: true, id, from, name, seeK: t.dataset.k || from});
  buzz(8);
  const bg = el('div', 'plc-bg'); bg.setAttribute('aria-hidden', 'true');
  const chip = el('div', 'plc-chip' + (plcItem(id) ? ' it' : ''));
  chip.innerHTML = `${plcItem(id) ? `<span class="badge">${ic(id === 'sp' ? 'heart' : 'bolt')}</span>` : sessBadge(S)}<span class="lt"><b>${esc(name)}</b><small>Touche un jour</small></span>
    <button class="plc-see" data-see>Voir</button><button class="plc-x" data-no aria-label="Annuler">${ic('close')}</button>`;
  document.body.append(bg, chip); document.body.classList.add('placing');
  PLC.bg = bg; PLC.chip = chip;
  bg.onclick = () => plcCancel();
  chip.querySelector('[data-no]').onclick = () => plcCancel();
  chip.querySelector('[data-see]').onclick = () => {
    const k = PLC.seeK; plcCancel(true);
    if (!plcItem(id)) ACT.sess({dataset: {id}}); else if (id === 'sp') ACT['sp-day']({dataset: {k}}); else ACT.ag({dataset: {id: id.slice(3), k}});
  };
  // Le planning se met juste sous l'élément qui flotte.
  const card = $('#planCard');
  window.scrollTo({top: Math.max(0, scrollY + card.getBoundingClientRect().top - 150), behavior: RM.matches ? 'auto' : 'smooth'});
  plcMark();
  // L'élément part de là où on l'a touché et vient flotter au-dessus du planning.
  const place = () => { const c = $('#planCard'); if (!c || !PLC.chip) return; const r = c.getBoundingClientRect(); PLC.chip.style.top = Math.max(10, r.top - PLC.chip.offsetHeight - 12) + 'px'; };
  place();
  const r0 = chip.getBoundingClientRect();
  chip.style.transition = 'none'; chip.style.transform = `translate(${src.left - r0.left}px,${src.top - r0.top}px)`; chip.style.opacity = '.4';
  requestAnimationFrame(() => requestAnimationFrame(() => { chip.style.transition = ''; chip.style.transform = ''; chip.style.opacity = ''; bg.classList.add('on'); chip.classList.add('on'); }));
  const loop = () => { if (!PLC.on || PLC.drop) return; place(); PLC.raf = requestAnimationFrame(loop); };
  PLC.raf = requestAnimationFrame(loop);
  PLC.ov = {close: () => plcCancel(true)}; OV.push(PLC.ov); ovSync();
};
// Les jours où on peut poser : aujourd'hui et après, sauf le jour d'où ça vient.
function plcMark() {
  if (!PLC.on) return; const tt = today(), c = $('#planCard'); if (!c) return;
  c.classList.add('plc-on');
  $$('.dayrow[data-k]', c).forEach(d => d.classList.toggle('dz', d.dataset.k >= tt && d.dataset.k !== PLC.from));
}
function plcEnd() {
  cancelAnimationFrame(PLC.raf); document.body.classList.remove('placing');
  const {bg, chip} = PLC; bg?.classList.remove('on');
  setTimeout(() => { bg?.remove(); chip?.remove(); }, 320);
  $('#planCard')?.classList.remove('plc-on'); $$('.dayrow.dz').forEach(d => d.classList.remove('dz', 'over'));
  if (PLC.ov) { const i = OV.indexOf(PLC.ov); if (i >= 0) { OV.splice(i, 1); ovSync(); } }
  for (const k of Object.keys(PLC)) delete PLC[k];
}
function plcCancel(quiet) {
  if (!PLC.on || PLC.drop) return;
  if (!quiet) buzz(5);
  PLC.chip?.classList.add('back'); plcEnd();
}
// Toucher un jour pendant le placement : on pose. Cet écouteur passe avant tous les autres, même celui des piles.
addEventListener('click', e => {
  if (!PLC.on || PLC.drop) return;
  if (e.target.closest?.('.plc-chip')) return;
  const card = e.target.closest?.('#planCard'); if (!card) return;
  if (e.target.closest('[data-act=wk]')) return;                      // changer de semaine reste possible
  e.stopPropagation(); e.preventDefault();
  const row = e.target.closest('.dayrow');
  if (!row?.classList.contains('dz')) { if (row) { row.classList.remove('nope'); void row.offsetWidth; row.classList.add('nope'); } buzz(4); return; }
  plcDrop(row);
}, true);
function plcDrop(row) {
  const to = row.dataset.k, {id, from, name, chip} = PLC; PLC.drop = true; cancelAnimationFrame(PLC.raf);
  row.classList.add('over'); buzz([12, 30, 12]);
  const tg = row.querySelector('.dc').getBoundingClientRect(), cr = chip.getBoundingClientRect();
  chip.classList.add('fly');
  chip.style.transform = `translate(${tg.left - cr.left}px,${tg.top - cr.top}px) scale(${Math.min(1, tg.width / cr.width).toFixed(3)})`;
  setTimeout(() => {
    chip.classList.add('gone');
    UI.land = to;
    const n = plcItem(id) ? famMoveItem(id, to, from) : (famPlace(id, to, from), famSess(id)?.name || name);
    PLC.drop = false; plcEnd(); renderTab(false);
    toast(`${n || name || 'Déplacé'} : ${DAYS[dow(to)]} ${dparse(to).getDate()}`);
  }, RM.matches ? 0 : 420);
}

// Plusieurs activités le même jour : elles s'empilent (on voit la 1re et les bords des autres, et leur nombre).
// Toucher la pile la déplie ; « Empiler » la referme. Ça garde l'onglet Séances court.
const stack = (items, key) => items.length < 2 ? items.join('') : `<div class="stk ${UI.stkOpen?.[key] ? 'open' : ''}" data-stk="${esc(key)}" style="--n:${items.length}">${items.map((h, i) => `<div class="stki" style="--i:${i}">${h}</div>`).join('')}<span class="stkn">${items.length} activités</span><button class="link sm stkc" data-act="stk-close" data-stk="${esc(key)}">${ic('chevU')} Empiler</button></div>`;
document.addEventListener('click', e => {
  const s = e.target.closest?.('.stk:not(.open)'); if (!s || PLC.on) return;
  e.preventDefault(); e.stopPropagation(); buzz(6);
  (UI.stkOpen ||= {})[s.dataset.stk] = true; s.classList.add('open', 'opening'); setTimeout(() => s.classList.remove('opening'), 600);
}, true);
ACT['stk-close'] = (t, e) => { e?.stopPropagation(); const s = t.closest('.stk'); if (UI.stkOpen) delete UI.stkOpen[t.dataset.stk]; s?.classList.remove('open'); buzz(5); };

// ---------- Séances ----------
// La carte du jour (comme la carte des calories dans Repas) : la petite flamme rouge de la semaine à côté du jour,
// l'anneau des séances qui comptent, et ce qui est prévu ou fait ce jour-là. Un jour gagné allume la carte.
function trainDayCard(k) {
  const t = today(), mon = monday(t), need = famNeed(), done = famWeekDone(mon), md = famMoveDays(monday(k)), ok = !!md[k] && UI.sFly?.k !== k;
  const lv = UI.sFly ? UI.sFly.from : done / need, row = famWeekPlan(monday(k))[dow(k)], logs = famLogsOn(k), M = famMinMin();
  const head = `<div class="row sb"><div class="kick t" style="margin:0">${miniFlame('s', lv, 'smini')} ${k === t ? 'Aujourd\'hui' : esc(drel(k)).replace(/^./, c => c.toUpperCase())}</div></div>`;
  const txt = done >= need ? 'Objectif de la semaine atteint : ta flamme est gagnée.' : `Encore ${plural(need - done, 'séance', 'séances')} cette semaine pour ta flamme.`;
  const items = [];
  for (const l of logs) items.push(logPill(l, famCounts(l) || l.quick ? '' : famCredit(l.min) ? ' · demi-séance' : ' · trop courte'));
  if (!logs.length && row?.sess && (row.state === 'today' || row.state === 'next')) items.push(k === t
    ? `<button class="btn go" data-act="sess" data-id="${row.sess.id}">${ic('play', 'fill')} ${esc(row.sess.name)} : commencer</button>`
    : `<button class="pill" data-act="sess" data-id="${row.sess.id}"><span class="lt"><b>${esc(row.sess.name)}</b><small>Prévue</small></span>${ic('chevR')}</button>`);
  if (!logs.length && row?.state === 'missed') items.push(`<p class="small muted">Séance pas faite. Pas grave : la suivante t'attend.</p>`);
  if (!items.length) items.push(`<p class="small muted">${k > t ? 'Rien de prévu ce jour-là.' : k === t ? 'Jour de repos. Envie de bouger ? Touche + dans ton planning.' : 'Jour de repos.'}</p>`);
  return `<div class="card sday ${ok ? 'won' : ''}">${head}
    <div class="en-row">${ring(Math.min(1, done / need), {s: 92, w: 9, c: 'var(--t)', label: fnum(Math.min(done, need)), sub: 'sur ' + need})}
      <div class="en-txt"><b class="num">${plural(Math.min(done, need), 'séance', 'séances')}</b><span>${txt}</span><small class="muted">Une séance compte à partir de ${M} min, une demi-séance à partir de ${FAM_HALF} min.</small></div></div>
    <div class="sday-c">${items.every(h => /^<(button|div) class="pill/.test(h)) ? stack(items, 'd' + k) : items.join('')}</div></div>`;
}
ACT.tday = t => { UI.trainDay = t.dataset.k; renderTab(false); };
function tTrain() {
  const prog = progOf(), t = today(), wk = famWeek(prog);
  // Le planning avance avec les jours : 7 jours centrés sur aujourd'hui (les 3 d'avant, aujourd'hui, les 3 d'après).
  const start = dadd(t, UI.weekOff * 7 - 3), N = 7, cache = {}, perWk = famWeekPlan().filter(r => r.sess).length;
  const rowOf = k => {
    const m = monday(k);
    if (!cache[m]) { let pl = famWeekPlan(m); const wo = Math.round(ddiff(m, monday(t)) / 7); if (wo > 0 && prog) pl = pl.map(r => r.sess && !r.pinned && prog.sessions.includes(r.sess) ? {...r, sess: prog.sessions[(prog.sessions.indexOf(r.sess) + perWk * wo) % prog.sessions.length]} : r); cache[m] = pl; }
    return cache[m][dow(k)];
  };
  const plan = [...Array(N)].map((_, i) => rowOf(dadd(start, i)));
  const sp = prof().sport?.kind, parts = [], mine = famMine();
  // En haut, comme Repas : la bande des jours (allumés quand la séance compte), puis la carte du jour.
  const md = famMoveDays(monday(t)), tk = UI.trainDay && monday(UI.trainDay) === monday(t) ? UI.trainDay : t;
  parts.push(dayPick(monday(t), tk, 'tday', d => d <= t && UI.sFly?.k !== d && !!md[d], 's', d => md[d], famNeed()));
  parts.push(trainDayCard(tk));
  // Mon programme, sous le planning : ses séances (et celles que la personne a créées, en couleur), à glisser sur un jour.
  const progHtml = !(prog || mine.length) ? '' : (`<div class="sec"><h2>Mon programme</h2>${prog?.by === 'coach' ? '<span class="tag g">Préparé par Oscar</span>' : ''}</div>
    <div class="card progc">${prog ? `<div class="kick t">${esc(prog.name)} · semaine ${wk.n} sur 4${wk.deload ? ' · allégée' : ''}</div>` : ''}
    <div class="list" style="margin-top:4px">${[...(prog?.sessions || []), ...mine].map(s => `<div class="li prow ${s.mine ? 'mine' : ''}" data-act="sess" data-id="${s.id}" role="button" tabindex="0">${sessBadge(s)}<span class="lt"><b>${esc(s.name)}</b><small>${s.mine ? 'Ma séance · ' : esc(s.sub || '') + ' · '}${plural(s.items.length, 'exercice', 'exercices')} · ${u(famVerMin(s, 'full', s.mine ? famWeekFor(s) : wk), 'min')}</small></span><button class="pkb" data-act="pick" data-pid="${s.id}" data-name="${esc(s.name)}" aria-label="Placer ${esc(s.name)} sur un jour">${ic('cal')}</button></div>`).join('')}</div>
    <p class="tiny muted" style="margin-top:8px">Touche une séance pour la voir. Touche ${ic('cal')} pour la placer sur un jour.</p></div>`);
  parts.push(`<div class="card" id="planCard"><div class="row sb"><button class="iconbtn" data-act="wk" data-d="-1" aria-label="Semaine d'avant">${ic('chevL')}</button><div style="text-align:center"><div class="kick" style="justify-content:center;margin:0">${UI.weekOff === 0 ? 'Mon planning' : UI.weekOff > 0 ? 'Plus tard' : 'Avant'}</div><b>${dshort(start)} – ${dshort(dadd(start, N - 1))}</b></div><button class="iconbtn" data-act="wk" data-d="1" aria-label="Semaine d'après" ${UI.weekOff >= 3 ? 'disabled style="opacity:.3"' : ''}>${ic('chevR')}</button></div>
    ${UI.weekOff >= 0 ? `<p class="tiny muted aghint">${ic('plus')} Touche + pour noter quelque chose de rapide : vélo, marche, un exercice…</p>` : ''}
    <div style="margin-top:6px">${plan.map(r => {
      const items = [];
      for (const l of r.logs) items.push(`<button class="pill done" data-act="log" data-id="${l.id}"><span class="badge t" style="width:32px;height:32px;border-radius:10px;display:grid;place-items:center;background:var(--t);color:#fff">${ic('check')}</span><span class="lt"><b>${esc(l.name)}</b><small>${u(l.min || 0, 'min')}${l.sid === 'act' ? '' : ' · ' + plural(famSetsDone(l), 'série', 'séries')}${famIntTxt(l) ? ' · ' + famIntTxt(l) : ''}</small></span>${ic('chevR')}</button>`);
      if (r.state === 'missed') items.push(`<div class="pill miss"><span class="lt"><b>Séance pas faite</b><small>Pas grave : la suivante t'attend.</small></span>${r.k >= dadd(t, -3) ? `<button class="btn sm soft" data-act="move" data-k="${r.k}">Déplacer</button>` : ''}</div>`);
      if (r.state === 'today' || r.state === 'next') items.push(`<div class="pill ${r.sess.mine ? 'mine' : ''}" data-act="sess" data-id="${r.sess.id}" role="button" tabindex="0"><span class="lt"><b>${mineMark(r.sess)}${esc(r.sess.name)}</b><small>${esc(r.sess.mine ? 'Ma séance' : r.sess.sub || '')}</small></span>${pkBtn(r.sess.id, r.k, r.sess.name)}<button class="pkb pkx" data-act="unplace" data-k="${r.k}" aria-label="Retirer ${esc(r.sess.name)} de ce jour">${ic('close')}</button></div>`);
      if (sp && (r.sportPlanned || r.sport.length)) items.push(r.sport.length ? `<div class="pill sp"><span class="lt"><b>${esc(sportName(sp))}</b><small>Faite · ${u(r.sport[0].min, 'min')}</small></span></div>`
        : `<div class="pill sp" data-act="sp-day" data-k="${r.k}" role="button" tabindex="0"><span class="lt"><b>${esc(sportName(sp))}</b><small>${r.k < t ? 'Pas notée' : 'Prévue'}</small></span>${r.k >= t ? pkBtn('sp', r.k, sportName(sp)) : ic('chevR')}</div>`);
      for (const a of r.ag) if (!a.done) items.push(agPill(a, r.k, t));
      if (r.mob) items.push(`<div class="pill mb"><span class="lt"><b>Mobilité</b><small>${esc((FAM_MOB.find(m => m.id === r.mob.id) || {}).n || '')}</small></span></div>`);
      return `<div class="dayrow ${r.k === t ? 'today' : r.k < t ? 'past' : ''} ${UI.land === r.k ? 'land' : ''}" data-k="${r.k}"><div class="dn"><small>${r.k === t ? 'Auj.' : DAYS_S[dow(r.k)]}</small><b>${dparse(r.k).getDate()}</b></div><div class="dc">${stack(items, 'p' + r.k) || '<span class="rest-day">Repos</span>'}</div>${r.k >= t ? `<button class="agadd" data-act="ag-add" data-k="${r.k}" aria-label="Ajouter le ${esc(dlong(r.k))}">${ic('plus')}</button>` : ''}</div>`;
    }).join('')}</div></div>`);
  parts.push(`<button class="btn soft wide" data-act="my-new" style="margin-top:12px;width:100%">${ic('plus')} Créer une séance</button>`);
  if (progHtml) parts.push(progHtml);
  const L = famLogs().reverse();
  parts.push(`<div class="sec"><h2>Historique</h2></div><div class="card">${L.length ? `<div class="list">${L.slice(0, UI.histAll ? 200 : 6).map(l => `<button class="li" data-act="log" data-id="${l.id}"><span class="badge">${dparse(l.date).getDate()}</span><span class="lt"><b>${esc(l.name)}</b><small>${esc(drel(l.date))} · ${u(l.min || 0, 'min')}${l.sid === 'act' ? '' : ' · ' + plural(famSetsDone(l), 'série', 'séries')}</small></span>${ic('chevR')}</button>`).join('')}</div>${L.length > 6 && !UI.histAll ? '<button class="link" data-act="hist-all">Tout voir</button>' : ''}` : `<div class="empty">${ic('dumb')}<p>Tes séances faites apparaîtront ici.</p></div>`}</div>`);
  return ['Séances', parts.join('')];
}
// Retirer une séance d'un jour du planning (seulement du planning : la séance reste dans « Mon programme »). On peut annuler.
ACT.unplace = (t, e) => {
  e?.stopPropagation();
  const k = t.dataset.k, mon = monday(k), before = SRC.get('plan', mon);
  famUnplace(k); buzz(8);
  toastUndo('Séance retirée de ' + drel(k), () => { if (before) FS.put('plan', mon, before); else FS.del('plan', mon); });
};
ACT.wk = t => { UI.weekOff = clamp(UI.weekOff + Number(t.dataset.d), -12, 3); renderTab(false); };
ACT['hist-all'] = () => { UI.histAll = true; renderTab(false); };
ACT.move = (t, e) => {
  e.stopPropagation();
  const from = t.dataset.k, mon = monday(from), cur = famPlanDays(mon), tt = today();
  // Un petit calendrier de 2 semaines : les jours passés ou qui ont déjà une séance sont grisés.
  const can = k => k >= tt && k !== from && !famPlanDays(monday(k)).includes(k);
  const days = [...Array(14)].map((_, i) => dadd(monday(tt), i));
  const o = sheet({title: 'Déplacer la séance', body: `<p class="small muted">Elle quitte ${esc(dlong(from))}. Touche un autre jour :</p>
    <div class="cal" id="mv">${DAYS_S.map(d => `<span>${d}</span>`).join('')}${days.map(k => `<button class="${k === from ? 'from' : ''} ${k === tt ? 'today' : ''}" data-k="${k}" ${can(k) ? '' : 'disabled'} aria-label="${esc(dlong(k))}">${dparse(k).getDate()}</button>`).join('')}</div>
    <p class="tiny muted">Grisé : jour passé ou qui a déjà une séance.</p>
    ${cur.includes(from) ? '<button class="link" data-skipday style="align-self:flex-start">Ne pas la faire cette semaine</button>' : ''}`});
  o.sh.querySelector('#mv').onclick = e2 => {
    const b = e2.target.closest('[data-k]'); if (!b || b.disabled) return; const to = b.dataset.k;
    famPlace(famWeekPlan(mon).find(r => r.k === from)?.sess?.id || famPlanSess(mon)[from] || null, to, from);
    if (from < tt) FS.put('flag', 'missed-' + from, {at: Date.now()});
    o.close(); buzz(10); toast('Séance déplacée à ' + drel(to));
  };
  o.sh.querySelector('[data-skipday]')?.addEventListener('click', () => { famUnplace(from); if (from < tt) FS.put('flag', 'missed-' + from, {at: Date.now()}); o.close(); toast('C\'est noté.'); });
};
// Détail d'une séance avant de la lancer : versions, échauffement, exercices.
ACT.sess = t => {
  const s = famSess(t.dataset.id); if (!s) return;
  const wk = famWeekFor(s), reco = famReco();
  if (UI.verFor !== today() + s.id || !UI.ver) { UI.ver = reco.v === 'rest' ? 'express' : reco.v; UI.verFor = today() + s.id; }
  const body = () => {
    const items = famVersion(s, UI.ver, wk);
    return `<p class="muted" style="margin-top:-6px">${esc(s.sub)}</p>
      <div class="seg light">${['full', 'light', 'express'].map(v => `<button data-act="ver-sh" data-v="${v}" class="${v === UI.ver ? 'on' : ''}">${FAM_VER[v]}<small>${u(famVerMin(s, v, wk), 'min')}</small>${v === reco.v ? '<i class="reco"></i>' : ''}</button>`).join('')}<span class="knob"></span></div>
      ${reco.why ? `<p class="why muted">${ic('info')}<span>${esc(reco.why)}</span></p>` : ''}
      <details class="card wuc" style="padding:14px 16px;box-shadow:none;background:var(--card2)"><summary style="font-weight:650;cursor:pointer">Échauffement · ${u(UI.ver === 'express' ? 3 : 5, 'min')} <small class="muted">· touche un mouvement pour le voir</small></summary>${warmList(s.items, UI.ver === 'express' ? 4 : 6)}</details>
      <div class="list exl" id="exl">${items.map((x, i) => { const e = EXF[x.ex]; return `<button class="li" data-act="exinfo" data-ex="${e.id}"><span class="badge t">${i + 1}</span><span class="lt"><b>${esc(e.n)}</b><small>${esc(tgtTxt(x.t, e))}</small></span>${ic('info')}</button>`; }).join('')}</div>`;
  };
  const o = sheet({title: esc(s.name), body: body(), foot: `<button class="btn go" data-act="start" data-id="${s.id}">${ic('play', 'fill')} Commencer</button>${s.mine ? `<button class="btn ghost" data-act="my-edit" data-id="${s.id}">${ic('edit')} Modifier</button>` : ''}`});
  o.rebody = () => { o.sh.querySelector('.sh-b').innerHTML = body(); segInit(o.sh); };
  segInit(o.sh); UI.sessSheet = o;
  typeof tutoEv === 'function' && tutoEv('open-sess');
};
ACT['ver-sh'] = t => { UI.ver = t.dataset.v; segMove(t); buzz(5); setTimeout(() => UI.sessSheet?.rebody?.(), 380); if ($('#todayCard')) renderTab(false); typeof tutoEv === 'function' && tutoEv('ver'); };
// L'échauffement : chaque mouvement se touche pour voir comment le faire (et la vidéo d'un exercice proche).
const warmList = (items, n = 6) => `<div class="list warmup">${famWarm(items, n).map((w, i) => `<button class="li wu" data-act="wuinfo" data-w="${w.id}" data-ex="${esc(w.ex || '')}" data-n="${esc(w.n)}" style="animation-delay:${i * 40}ms"><span class="badge t">${i + 1}</span><span class="lt"><b>${esc(w.n)}</b><small>${esc(w.d)}</small></span>${ic('info')}</button>`).join('')}</div>`;
ACT.wuinfo = t => {
  const w = FAM_WU[t.dataset.w]; if (!w) return; const e = t.dataset.ex && EXF[t.dataset.ex];
  sheet({title: esc(t.dataset.n || w.n), body: `<p class="kick">${esc(w.d)}</p>${e ? vidHtml(e) : ''}<ol class="wsteps">${w.steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol>${e && t.dataset.w !== 'light' ? `<p class="tiny muted">La vidéo montre l'exercice « ${esc(e.n)} » : ici, fais-le plus doucement, sans charge.</p>` : ''}`});
};
function tgtTxt(t, e) {
  if (e.act) return famDur(t.reps[0]) + (t.sets > 1 ? ' · ' + t.sets + ' fois' : '');
  const r =t.reps[0] === t.reps[1] ? String(t.reps[0]) : t.reps[0] + '-' + t.reps[1];
  const unit = e.unit === 's' ? NB + 's' : '';
  return `${t.sets}${NB}×${NB}${r}${unit}${t.rir != null ? ' · ' + (t.rir === 0 ? 'jusqu\'à l\'échec' : t.rir + NB + 'en réserve') : ''}${t.fail ? ' · dernière à l\'échec' : ''} · repos ${t.rest >= 60 ? (t.rest % 60 ? Math.floor(t.rest / 60) + NB + 'min' + NB + (t.rest % 60) : t.rest / 60 + NB + 'min') : t.rest + NB + 's'}`;
}
// La fiche d'un exercice : la vidéo libre (ou celle d'un expert), le lien YouTube, puis les conseils point par point.
function vidHtml(e) {
  const v = typeof famVid === 'function' ? famVid(e.id) : null;
  if (!v) return '';
  const play = `<span class="vplay">${ic('play', 'fill')}</span>`;
  if (v.k === 'clip') return `<figure class="vbox on"><video src="${v.src}" muted loop autoplay playsinline preload="metadata" aria-label="Le mouvement en vidéo" onerror="this.closest('figure').remove()"></video></figure><p class="vcred">Vidéo libre · ${esc(v.by)}</p>`;
  if (v.k === 'free') return `<figure class="vbox" data-act="vplay" data-src="${esc(v.src)}" role="button" tabindex="0" aria-label="Voir le mouvement en vidéo">${v.poster ? `<img src="${esc(v.poster)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">` : ''}${play}<span class="vlab">Voir le mouvement</span></figure>
    <p class="vcred">${v.note ? esc(v.note) + ' · ' : ''}Vidéo libre : ${esc(v.by)} · <a href="${esc(v.page)}" target="_blank" rel="noopener">${esc(v.lic)}</a></p>`;
  return `<figure class="vbox" data-act="vplay" data-yt="${esc(v.yt)}" role="button" tabindex="0" aria-label="Voir le mouvement en vidéo"><img src="https://i.ytimg.com/vi/${esc(v.yt)}/hqdefault.jpg" alt="" loading="lazy" referrerpolicy="no-referrer">${play}<span class="vlab">Voir la vidéo</span></figure><p class="vcred">Vidéo d'un expert sur YouTube (en anglais : regarde surtout le geste).</p>`;
}
ACT.vplay = t => {
  if (t.classList.contains('on')) { const v = t.querySelector('video'); if (v) v.paused ? v.play() : v.pause(); return; }
  t.classList.add('on'); buzz(6);
  if (t.dataset.yt) t.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(t.dataset.yt)}?autoplay=1&mute=1&playsinline=1&rel=0&modestbranding=1" title="Vidéo de l'exercice" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  else {
    const v = el('video'); Object.assign(v, {src: t.dataset.src, muted: true, loop: true, autoplay: true, playsInline: true, preload: 'auto'});
    v.setAttribute('playsinline', ''); v.setAttribute('aria-label', 'Le mouvement en vidéo');
    v.onerror = () => { t.classList.remove('on'); t.innerHTML = '<span class="vlab">Vidéo indisponible pour le moment</span>'; };
    t.append(v); t.classList.add('load'); v.addEventListener('playing', () => t.classList.remove('load'), {once: true}); v.play?.().catch(() => {});
  }
};
const TIP_H = [['Se placer', 'pin'], ['Le mouvement', 'arrow'], ['Respirer', 'wind'], ['Sécurité', 'shield'], ['À éviter', 'close']];
function tipsHtml(e) {
  const T = e.act ? FAM_TIPS_ACT : (typeof FAM_TIPS !== 'undefined' && FAM_TIPS[e.id]);
  if (!T) return FAM_SHEET[e.id] ? `<dl class="exsheet">${['Se placer', 'Faire le mouvement', 'Respirer', 'Sécurité'].map((h, i) => `<dt>${h}</dt><dd>${esc(FAM_SHEET[e.id][i])}</dd>`).join('')}</dl>` : `<ol class="steps">${e.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>`;
  return `<div class="tips">${TIP_H.map(([h, icn], i) => { const L = [].concat(T[i] || []); return L.length ? `<section class="tip t${i}" style="animation-delay:${80 + i * 60}ms"><h4>${ic(icn)}${h}</h4><ul>${L.map(x => `<li>${esc(x)}</li>`).join('')}</ul></section>` : ''; }).join('')}</div>`;
}
ACT.exinfo = t => {
  const e = EXF[t.dataset.ex]; if (!e) return;
  sheet({title: esc(e.n), body: `<p class="small muted" style="margin-top:-8px">${esc(e.g)}${e.unit === 'pdc' ? ' · poids du corps' : ''}</p>
    ${vidHtml(e)}
    <a class="ytlink" href="${esc(famYtUrl(e.id, e.n))}" target="_blank" rel="noopener">${ic('play', 'fill')}<span><b>${FAM_YT[e.id] ? 'Une vidéo plus complète sur YouTube' : 'Chercher des vidéos sur YouTube'}</b><small>S'ouvre dans YouTube</small></span>${ic('chevR')}</a>
    <p class="cue">${esc(e.cue)}</p>${tipsHtml(e)}
    ${e.alt.length ? `<p class="kick" style="margin-top:6px">Peut se remplacer par</p><div class="list">${e.alt.map(id => EXF[id]).filter(Boolean).map(a => `<button class="li" data-act="exinfo" data-ex="${a.id}"><span class="lt"><b>${esc(a.n)}</b><small>${esc(a.g)}</small></span>${ic('info')}</button>`).join('')}</div>` : ''}`});
};
ACT.log = t => {
  const l = FS.get('log', t.dataset.id); if (!l) return;
  sheet({title: esc(l.name), body: `<p class="muted" style="margin-top:-6px">${esc(dlong(l.date))} · ${u(l.min || 0, 'min')}${l.v && l.v !== 'full' ? ' · version ' + FAM_VER[l.v].toLowerCase() : ''}${famIntTxt(l) ? ' · ' + famIntTxt(l) : ''}</p>
    ${(l.items || []).map(x => { const e = EXF[x.ex] || {n: x.ex, unit: 'kg'}; const S = (x.sets || []).filter(s => s.done); return `<div class="card" style="box-shadow:none;background:var(--card2);padding:14px"><b>${esc(e.n)}</b>${S.length ? `<table class="sets-t"><thead><tr><th>Série</th>${e.unit === 'kg' ? '<th>Charge</th>' : ''}<th>${e.unit === 's' ? 'Durée' : 'Rép.'}</th><th>Réserve</th></tr></thead><tbody>${S.map((s, i) => `<tr><td>${i + 1}</td>${e.unit === 'kg' ? `<td>${Number(s.kg) ? fkg(s.kg) + NB + 'kg' : '–'}</td>` : ''}<td>${e.act ? famDur(s.reps) : (s.reps || 0) + (e.unit === 's' ? NB + 's' : '')}</td><td>${s.rir != null ? s.rir : '–'}</td></tr>`).join('')}</tbody></table>` : '<p class="small muted" style="margin-top:6px">Pas fait</p>'}</div>`; }).join('')}
    ${(l.records || []).length ? `<p class="kick g">${ic('trophy')} ${plural(l.records.length, 'record', 'records')}</p>` : ''}`,
    foot: `<button class="btn ghost" data-del="${l.id}">${ic('trash')} Supprimer cette séance</button>`}).sh.querySelector('[data-del]').onclick = async e => {
      const id = e.currentTarget.dataset.del;   // à lire avant l'attente : après, currentTarget est vide
      if (!await ask('Supprimer cette séance ?', 'Elle disparaît de ton historique et de tes progrès.', 'Supprimer', 'Garder', true)) return;
      FS.del('log', id); closeSheets(); toast('Séance supprimée');
    };
};
// Mobilité : 10 minutes guidées, sans matériel.
ACT.mob = t => {
  const m = FAM_MOB.find(x => x.id === t.dataset.id) || FAM_MOB[(dow(today()) + 1) % FAM_MOB.length];
  const o = sheet({title: esc(m.n), body: `<p class="muted" style="margin-top:-6px">${u(m.min, 'min')} · sans matériel · respire lentement</p>
    <div class="list">${m.moves.map(([n, d, c], i) => `<div class="li"><span class="badge f">${i + 1}</span><span class="lt"><b>${esc(n)}</b><small>${esc(c)}</small></span><span class="small" style="font-weight:650;white-space:nowrap">${esc(d)}</span></div>`).join('')}</div>`,
    foot: `<button class="btn" style="background:var(--f);color:#fff" data-ok>${ic('check')} C'est fait</button>`});
  o.sh.querySelector('[data-ok]').onclick = () => { FS.put('mob', today(), {id: m.id, date: today(), at: Date.now()}); o.close(); buzz(15); toast('Mobilité faite. Ton corps te remercie.'); };
};

// ---------- Repas ----------
// La règle de la main, avec le poids que ça représente (à peu près, pour un adulte).
// La règle de la main : une ligne discrète en bas de l'onglet Repas (une indication, rien à toucher).
const HAND = [['Protéines', '1 paume'], ['Légumes', '1 poing'], ['Féculents', '1 main'], ['Graisses', '1 pouce']];
const handHtml = () => `<div class="handc"><div class="hand1">${HAND.map(([n, q]) => `<div><small>${n}</small><b>${q}</b></div>`).join('')}</div><p class="tiny muted">À chaque repas, sans peser : ta main donne la bonne quantité.</p></div>`;
const FOOD_TIPS = ['Des protéines à chaque repas (25 à 30' + NB + 'g) aident à garder le muscle, surtout après 40 ans.', 'Après la séance, un vrai repas dans les 2 heures suffit : pas besoin de shaker.', 'Calcium : 2 à 3 laitages par jour, ou une eau riche en calcium. Bon pour les os.', 'Un grand verre d\'eau au réveil : c\'est le plus facile à prendre.', 'Légumes au moins à 2 repas : fibres, vitamines, et ça cale.', 'Le soir, des protéines « lentes » (fromage blanc, skyr) aident la récupération de la nuit.'];
const macTxt = a => `${fbig(a.k)}${NB}kcal · P${NB}${a.p} · G${NB}${a.c} · L${NB}${a.f}`;
// Une barre avec 3 repères, dans l'ordre : le minimum, l'optimal, le maximum. Le jour repas est réussi entre le minimum et le maximum.
// Les 3 barres (protéines, glucides, lipides) ont la même échelle, en grammes : 1 g prend la même place sur les 3 barres.
// 105 g de lipides au maximum tombe donc bien avant 365 g de glucides : on voit tout de suite qu'il en faut moins.
// La bande claire = la zone à viser (du minimum au maximum). Dessous, une seule ligne : min, optimal, max, collée à la zone.
// end : jusqu'où va la barre, en grammes (le plus grand maximum des 3 barres, plus un peu de marge).
const barEnd = L => Math.max(...L.filter(x => x && x[1]).map(([, opt, max]) => max || opt * 1.1)) * 1.06;
function rangeBar(v, min, opt, max, cls = '', end = barEnd([[min, opt, max]])) {
  const pc = x => clamp(100 * x / end, 0, 100), r1 = x => Math.round(x * 10) / 10;
  const st = max && v > max ? 'over' : v >= opt ? 'hit' : v >= min ? 'ok' : '';
  const a = pc(min), b = pc(opt), c = max ? pc(max) : b;
  return `<div class="plo"><span style="left:${r1(clamp(b, 4, 96))}%">${Math.round(opt)}</span></div><div class="pbar ${cls} ${st}"><s class="zn" style="left:${r1(a)}%;width:${r1(Math.max(1, c - a))}%"></s><i style="width:${r1(pc(v))}%"></i><em style="left:${r1(a)}%"></em><em class="g" style="left:${r1(b)}%"></em>${max ? `<em class="x" style="left:${r1(c)}%"></em>` : ''}</div>
    <div class="pln"><span style="left:${r1(clamp(a, 4, 96))}%">${Math.round(min)}</span>${max ? `<span style="left:${r1(clamp(c, 4, 96))}%">${Math.round(max)}</span>` : ''}</div>`;
}
const protBar = (v, P, end) => rangeBar(v, P.min, P.goal, P.max, '', end);
const macBar = (lab, v, min, opt, max, cls, end) => `<div class="mac ${cls}"><div class="row sb small"><span><b>${lab}</b></span><b class="num">${u(v, 'g')}</b></div>${rangeBar(v, min, opt, max, cls, end)}</div>`;
// Le poids : le dernier noté (ou celui du questionnaire). Chaque pesée met à jour les calories et les protéines.
const famWeights = () => SRC.list('weight').filter(w => Number(w.kg)).sort((a, b) => a.id.localeCompare(b.id));
function weighBtn() {
  const W = famWeights(), w0 = W[0], w1 = W.at(-1), diff = w0 && w1 && w0 !== w1 ? Math.round((w1.kg - w0.kg) * 10) / 10 : null;
  return `<button class="weigh" data-act="weigh">${ic('scale')}<span><b>${w1 ? u(fnum(w1.kg), 'kg') : prof().kg ? u(fnum(prof().kg), 'kg') : 'Mon poids'}</b><small>${w1 ? 'pesé ' + esc(drel(w1.id)) + (diff != null ? ` · ${diff > 0 ? '+' : ''}${fnum(diff)}${NB}kg depuis le début` : '') : 'Note ton poids : tout se met à jour'}</small></span><span class="tag f">Me peser</span></button>`;
}
function energyCard(k) {
  const p = prof(), kc = famKcal(p, k), P = famProt(p), d = famDayEat(k), fd = famFoodDay(k), fw = fd ? famFoodWeek(monday(today())) : 0, hold = UI.fFly?.k === k;
  const head = `<div class="row sb"><div class="kick f" style="margin:0">${fd ? miniFlame('r', UI.fFly ? UI.fFly.from : fw / FAM_FOOD_NEED, 'fmini') : ic('flame')} ${k === today() ? 'Aujourd\'hui' : esc(drel(k)).replace(/^./, c => c.toUpperCase())}</div><button class="link sm" data-act="kcal-info">Mes calories</button></div>`;
  if (!kc) return `<div class="card">${head}<p class="small muted" style="margin-top:6px">Ajoute ta taille et ton poids pour connaître tes calories et tes protéines.</p><button class="btn sm soft" data-act="kcal-info" style="margin-top:10px">Calculer</button></div>`;
  const pk = Math.min(1, d.k / kc.tgt), over = d.k > kc.tgt * (fd?.hi || 1.1);
  const E = barEnd([P && [P.min, P.goal, P.max], [kc.carbMin, kc.carb, kc.carbMax], [kc.fatMin, kc.fat, kc.fatMax]]);
  const ex = kc.ex?.kcal ? `<p class="exk">${ic('bolt')} <span>+${NB}${fbig(kc.ex.kcal)} kcal grâce à ${esc(kc.ex.what.map(w => w[0]).join(', '))}</span></p>` : '';
  return `<div class="card energy ${fd?.ok && !hold ? 'won' : ''}">${head}
    <div class="en-row">${ring(pk, {s: 92, w: 9, c: over ? 'var(--gold)' : 'var(--f)', label: fbig(d.k), sub: 'kcal'})}
      <div class="en-txt"><b class="num">${fbig(Math.max(0, kc.tgt - d.k))}<small> kcal</small></b><span>${d.k >= kc.tgt * (fd?.lo || 0.9) ? (over ? 'Un peu au-dessus : pas grave, demain on équilibre.' : 'Dans ton objectif du jour.') : 'restent pour atteindre ' + fbig(kc.tgt) + ' kcal'}</span>
      ${d.pk > d.k ? `<small class="muted">Prévu dans tes repas : ${fbig(d.pk)} kcal. Touche le rond quand c'est mangé.</small>` : ''}</div></div>${ex}
    ${P ? `<div class="en-prot"><div class="row sb small"><span><b>Protéines</b></span><b class="num">${u(d.p, 'g')}</b></div>${protBar(d.p, P, E)}</div>` : ''}
    <div class="macs">${macBar('Glucides', d.c, kc.carbMin, kc.carb, kc.carbMax, 'c', E)}${macBar('Lipides', d.f, kc.fatMin, kc.fat, kc.fatMax, 'l', E)}</div>
    ${fd ? `<p class="fdflame ${fd.ok ? 'on' : ''}">${ic('flame')} <span>${fd.ok ? 'Journée réussie pour ton objectif repas !' : !fd.d.any ? 'Touche le rond d\'un repas mangé : les barres se remplissent.' : 'Pour réussir ta journée repas : ' + esc(famMissTxt(fd)) + '.'}</span></p>` : ''}
    ${weighBtn()}</div>`;
}
function tFood() {
  const k = UI.foodDay || today(), mon = monday(k), m = FS.get('meals', k) || {}, parts = [];
  {
    parts.push(dayPick(mon, k, 'fday', d => d <= today() && UI.fFly?.k !== d && !!famFoodDay(d)?.ok, 'r', d => famFoodDay(d)?.ok ? 1 : 0, FAM_FOOD_NEED));
    parts.push(energyCard(k));
    const any = FAM_MOMENTS.some(([s]) => !famMealEmpty(m[s]));
    parts.push(`<div class="card"><div class="list" id="mealList">${FAM_MOMENTS.map(([s, n]) => { const x = famMealEmpty(m[s]) ? null : m[s]; const a = famMealMac(x); return `<div class="meal" data-s="${s}"><button class="mt" data-act="meal" data-s="${s}"><small>${n}</small>${x ? `<b>${esc(famMealName(x))}</b><span>${macTxt(a)}</span>` : '<b class="add">+ Choisir</b>'}</button>${x ? `${x.id ? `<button class="mrm msw" data-act="meal-sw" data-s="${s}" aria-label="Changer ce plat">${ic('cycle')}</button>` : ''}<button class="mrm" data-act="meal-rm" data-s="${s}" aria-label="Retirer ce plat">${ic('close')}</button><button class="tick ${x.ok ? 'on' : ''}" data-act="meal-ok" data-s="${s}" aria-label="Mangé">${ic('check')}</button>` : ''}</div>`; }).join('')}</div>
      <p class="tiny muted" style="margin-top:6px">P = protéines, G = glucides, L = lipides (en grammes). Touche le rond quand c'est mangé.</p>
      <div class="mtools"><button class="btn sm soft" data-act="fill-day">${ic('plate')} Remplir ce jour</button><button class="btn sm soft" data-act="fill-week">${ic('cal')} Remplir la semaine</button>
      ${any ? `<button class="btn sm ghost" data-act="clear-day">${ic('trash')} Tout effacer ce jour</button>` : ''}<button class="btn sm ghost" data-act="clear-week">Vider la semaine</button></div></div>`);
  }
  // L'eau : des verres de 25 cl, jusqu'au maximum de la personne. Le minimum et le maximum dépendent d'elle (poids, âge, sexe) et du sport du jour.
  const wMin = famWaterMin(prof(), k), wMax = famWaterMax(prof(), k), wN = m.water || 0;
  parts.push(`<div class="card"><div class="row sb"><div><div class="kick r">${ic('drop')} Eau${k === today() ? '' : ' · ' + esc(drel(k))}</div><h3 class="wh">${waterHead(wN, wMin)}</h3></div></div><div class="glasses" style="grid-template-columns:repeat(${wMax > 8 ? Math.ceil(wMax / 2) : wMax},minmax(0,1fr))">${[...Array(wMax)].map((_, i) => `<button class="glass ${i < wN ? 'on' : ''} ${i >= wMin ? 'opt' : ''}" data-act="water" data-i="${i}" aria-label="Verre ${i + 1}">${i === wMin - 1 ? '<em>min</em>' : i === wMax - 1 ? '<em>max</em>' : ''}</button>`).join('')}</div><p class="tiny muted wtip">1 verre = 25${NB}cl · au plus ${u(fnum(wMax * 0.25, 2), 'L')}</p></div>`);
  return ['Repas', parts.join('')];
}
ACT.fday = t => { UI.foodDay = t.dataset.k; renderTab(false); };
const waterHead = (wN, wMin) => `${u(fnum(wN * 0.25, 2), 'L')} <span class="muted small" style="font-weight:600">${wN >= wMin ? 'minimum atteint' : `minimum ${u(fnum(wMin * 0.25, 2), 'L')}`}</span>`;
// Un verre touché se remplit tout de suite, sur place : on ne redessine pas toute la page à chaque verre
// (sur un téléphone lent, le toucher suivant tombait pendant le redessin et se perdait). La page (flamme du jour, ce qu'il manque)
// se met à jour une fois qu'on a fini de toucher les verres.
let PTR_DOWN = false;
addEventListener('pointerdown', () => { PTR_DOWN = true; }, true);
for (const ev of ['pointerup', 'pointercancel']) addEventListener(ev, () => { PTR_DOWN = false; }, true);
ACT.water = t => {
  const k = UI.foodDay || today(), m = FS.get('meals', k) || {}, i = Number(t.dataset.i), w = (m.water || 0) === i + 1 ? i : i + 1;
  UI.quiet = true; FS.put('meals', k, {...m, water: w}); UI.quiet = false; buzz(6);
  const card = t.closest('.card');
  if (card) { $$('.glass', card).forEach((g, j) => g.classList.toggle('on', j < w)); const h = card.querySelector('.wh'); if (h) h.innerHTML = waterHead(w, famWaterMin(prof(), k)); }
  clearTimeout(UI.waterT);
  const later = () => { if (PTR_DOWN) { UI.waterT = setTimeout(later, 400); return; } if (UI.tab === 'food' && UI.screen === 'main' && !UI.live && !OV.length) renderTab(false); };
  UI.waterT = setTimeout(later, 1300);
};
ACT['meal-ok'] = t => { const k = UI.foodDay || today(), m = FS.get('meals', k) || {}, s = t.dataset.s; if (prof().meals === 'non') FS.put('profile', 'main', {...prof(), meals: 'plan'}); FS.put('meals', k, {...m, [s]: {...m[s], ok: !m[s]?.ok}}); buzz(8); };
// Retirer un plat d'un geste : la ligne se replie, puis le plat part. « Annuler » le remet.
ACT['meal-sw'] = t => {
  const k = UI.foodDay || today(), s = t.dataset.s, old = (FS.get('meals', k) || {})[s]; if (!old) return;
  const got = famSwapMeal(k, s, prof().veg); buzz(10);
  if (!got) return toast('Pas d\'autre plat qui convient pour ce moment.');
  toastUndo(`Changé : ${famMealName(got)}`, () => FS.put('meals', k, {...(FS.get('meals', k) || {}), [s]: old}));
};
ACT['meal-rm'] = t => {
  const k = UI.foodDay || today(), s = t.dataset.s, row = t.closest('.meal'), m = FS.get('meals', k) || {}, old = m[s]; if (!old) return;
  buzz(10); row?.classList.add('out');
  setTimeout(() => { const n = {...(FS.get('meals', k) || {})}; delete n[s]; FS.put('meals', k, n); toastUndo('Plat retiré', () => FS.put('meals', k, {...(FS.get('meals', k) || {}), [s]: old})); }, RM.matches ? 0 : 280);
};
// Remplir ce jour ou la semaine : on choisit d'abord le genre de plats (élaborés, normaux ou flash).
function fillPick(title, done) {
  const o = sheet({title, body: `<p class="small muted" style="margin-top:-6px">Les cases vides se remplissent avec des plats qui tombent dans tes repères.</p>
    <div class="fillc"><button data-fill="elab">${ic('star')}<span><b>Plats élaborés</b><small>Pour cuisiner : 40 minutes et plus</small></span></button>
    <button data-fill="norm">${ic('plate')}<span><b>Plats normaux</b><small>Le temps habituel : 20 à 30 minutes</small></span></button>
    <button data-fill="flash">${ic('bolt')}<span><b>Plats flash</b><small>10 minutes maximum, pour les jours pressés</small></span></button></div>`});
  o.sh.addEventListener('click', e => { const b = e.target.closest('[data-fill]'); if (!b) return; o.close(); buzz(12); done(b.dataset.fill); });
}
const FILL_W = {elab: 'de plats élaborés', norm: 'de repas', flash: 'de plats flash'};
ACT['fill-day'] = () => { const k = UI.foodDay || today(); fillPick('Remplir ce jour', kind => { famFillWeek(k, prof().veg, 1, kind); toast(`Ta journée ${FILL_W[kind]} est prête. Touche × pour retirer un plat.`); }); };
ACT['fill-week'] = () => fillPick('Remplir la semaine', kind => { famFillWeek(monday(UI.foodDay || today()), prof().veg, 7, kind); toast(`Ta semaine ${FILL_W[kind]} est prête. Change ce que tu veux.`); });
ACT['clear-day'] = () => {
  const k = UI.foodDay || today(), m = FS.get('meals', k) || {}, old = {...m};
  $$('#mealList .meal').forEach((r, i) => { if (r.querySelector('.mrm')) { r.style.transitionDelay = i * 45 + 'ms'; r.classList.add('out'); } }); buzz([10, 30, 10]);
  setTimeout(() => { FS.put('meals', k, m.water ? {water: m.water} : {}); toastUndo('Journée effacée', () => FS.put('meals', k, old)); }, RM.matches ? 0 : 380);
};
ACT['clear-week'] = async () => {
  if (!await ask('Vider la semaine ?', 'Les repas prévus de cette semaine sont retirés. L\'eau reste.', 'Vider', 'Annuler', true)) return;
  const mon = monday(UI.foodDay || today()); for (let i = 0; i < 7; i++) { const k = dadd(mon, i), m = FS.get('meals', k); if (m) FS.put('meals', k, m.water ? {water: m.water} : {}); }
};
// Un message avec « Annuler » (5 secondes).
function toastUndo(msg, undo) {
  toast(msg, 5000); const t = $('.toast'); if (!t) return;
  const b = el('button', 'undo', 'Annuler'); t.append(' ', b); t.classList.add('act');
  b.onclick = () => { undo(); buzz(8); t.classList.remove('on', 'act'); };
}

// ---------- Le choix d'un repas : aliments simples, idées de plats, aliments cherchés ou scannés, favoris ----------
const OFF = 'https://world.openfoodfacts.org';
const OFF_F = 'code,product_name,product_name_fr,generic_name_fr,brands,nutriments,serving_quantity,image_front_thumb_url';
const OFF_S = 'https://search.openfoodfacts.org/search';
const r1 = x => Math.round((Number(x) || 0) * 10) / 10;
// Un produit Open Food Facts → un aliment simple (nom, marque, valeurs pour 100 g).
function offFood(p) {
  const n = p.nutriments || {}, k = n['energy-kcal_100g'] ?? (n.energy_100g ? n.energy_100g / 4.184 : null);
  const name = (p.product_name_fr || p.product_name || p.generic_name_fr || '').trim();
  if (!name || k == null) return null;
  return {code: String(p.code || ''), n: name.slice(0, 60), b: String([].concat(p.brands || '')[0] || '').split(',')[0].replace(/^[a-z]{2}:/, '').trim().slice(0, 30).replace(/^./, c => c.toUpperCase()), k100: Math.round(Number(k)), p100: r1(n.proteins_100g), c100: r1(n.carbohydrates_100g), f100: r1(n.fat_100g), sv: Number(p.serving_quantity) || 0, img: p.image_front_thumb_url || ''};
}
// ---------- La grande base d'aliments, sur le téléphone (pas besoin de réseau) ----------
// 1. Les aliments simples de l'appli (avec leur portion), 2. ceux de TNR Athletics (avec leur portion), 3. la table Ciqual de l'Anses (3 000 aliments).
// Chaque aliment a ses calories, ses protéines, ses glucides et ses lipides pour 100 g.
const fkey = x => fold(String(x || '').replace(/œ/gi, 'oe').replace(/æ/gi, 'ae')).replace(/\s+/g, ' ');
let FAM_ALL = null;
function famAll() {
  if (FAM_ALL) return FAM_ALL;
  const cuit = /\s+cuit(e|s|es)?$/i, seen = new Set(), out = [];
  const add = (f, src) => { const k = fkey(f.n); if (seen.has(k)) return; seen.add(k); out.push({...f, src, _k: ' ' + k}); };
  FAM_BASE.forEach(f => add(f, 0));
  (typeof FAM_MORE !== 'undefined' ? FAM_MORE : []).forEach(([n, k, p, c, f, sv, svn], i) => add({id: 'm' + i, base: true, n: n.replace(cuit, ''), ref: cuit.test(n) ? 'cuit' : 'cru', k100: k, p100: p, c100: c, f100: f, sv, svn}, 1));
  (typeof FAM_CIQ !== 'undefined' ? FAM_CIQ : []).forEach(([n, k, p, c, f], i) => add({id: 'q' + i, base: true, ciq: true, n, k100: k, p100: p, c100: c, f100: f}, 2));
  return (FAM_ALL = out);
}
// Les mots cherchés : sans accents, sans majuscules, « salades » trouve « salade », « boeuf » trouve « bœuf ».
const fwords = q => fkey(q).split(' ').filter(Boolean).map(w => w.length > 3 ? w.replace(/(s|x)$/, '') : w);
function famFind(q, list = famAll(), max = 60) {
  const W = fwords(q); if (!W.length) return [];
  const R = [];
  for (const f of list) {
    const k = f._k || ' ' + fkey(f.n); if (!W.every(w => k.includes(w))) continue;
    // En premier : le nom qui commence par le mot cherché, puis un mot entier, puis le plus court. Les aliments simples avant la table Ciqual.
    let sc = (f.src || 0) * 12 + k.length / 5;
    if (k.startsWith(' ' + W[0])) sc -= 40; else if (k.includes(' ' + W[0])) sc -= 15;
    if (W.length === 1 && new RegExp('^ ' + W[0] + '(s|x)?( |$)').test(k)) sc -= 20;
    R.push([sc, f]);
  }
  return R.sort((a, b) => a[0] - b[0]).slice(0, max).map(x => x[1]);
}
// Chercher sur Internet : les produits du commerce d'Open Food Facts (base ouverte et gratuite). Un simple programme, pas d'IA.
// On ne garde que ceux qui ont leurs calories, protéines, glucides et lipides, et des valeurs qui se tiennent.
async function offSearch(q, signal) {
  const r = await fetch(`${OFF_S}?q=${encodeURIComponent(q)}&langs=fr&page_size=50&fields=${OFF_F}`, {signal});
  if (!r.ok) throw new Error(r.status);
  const seen = new Set();
  return ((await r.json()).hits || []).filter(p => { const n = p.nutriments || {}; return n.proteins_100g != null && n.carbohydrates_100g != null && n.fat_100g != null; })
    .map(offFood).filter(f => {
      if (!f || f.k100 > 950 || f.p100 + f.c100 + f.f100 > 105) return false;
      const est = 4 * f.p100 + 4 * f.c100 + 9 * f.f100; if (Math.abs(f.k100 - est) > Math.max(60, 0.5 * f.k100)) return false;
      const k = fkey(f.n + ' ' + f.b); if (seen.has(k)) return false; seen.add(k); return true;
    }).slice(0, 30);
}
const favs = () => SRC.list('foodfav').sort((a, b) => (b.buy ? 1 : 0) - (a.buy ? 1 : 0) || (b.at || 0) - (a.at || 0));
// Les aliments cherchés ou scannés récemment (les 8 derniers), pour les retrouver vite.
const recents = () => (SRC.get('flag', 'frecent')?.items || []);
function recentAdd(f) { const {kcal, p, c, f: _f, g, st, ...keep} = f, id = favId(f); FS.put('flag', 'frecent', {items: [keep, ...recents().filter(x => favId(x) !== id)].slice(0, 8), at: Date.now()}); }
// Mes courses : un produit scanné et « ajouté dans mes courses » est chez moi. Il passe dans les favoris, et les plats qui l'utilisent sont proposés en premier.
function pantryAdd(f, on = true) { const id = favId(f), {id: _i, kcal, p, c, f: _f, g, st, ...keep} = f; if (on) FS.put('foodfav', id, {...(FS.get('foodfav', id) || {}), ...keep, buy: true, at: Date.now()}); else { const o = FS.get('foodfav', id); if (o) { const {buy, ...r} = o; FS.put('foodfav', id, r); } } }
const favId = f => f.code ? 'c' + f.code : 'n' + fold(f.n).replace(/ /g, '-').slice(0, 40);
const isFav = f => !!FS.get('foodfav', favId(f));
function favToggle(f, on) { const id = favId(f); if (on ?? !isFav(f)) { const {id: _i, kcal, p, c, f: _f, ...keep} = f; FS.put('foodfav', id, {...keep, at: Date.now()}); } else FS.del('foodfav', id); }
const foodRow = (f, i, src) => `<div class="li frow" style="animation-delay:${Math.min(i, 10) * 30}ms"><button class="fpick" data-fsrc="${src}" data-fi="${i}">${f.img ? `<img class="fimg" src="${esc(f.img)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'fimg'}))">` : `<span class="fimg ${f.base ? 'b' : ''}"></span>`}<span class="lt"><b>${esc(f.n)}</b><small>${f.b ? esc(f.b) + ' · ' : ''}${f.k100}${NB}kcal · P${NB}${fnum(f.p100)} · G${NB}${fnum(f.c100 || 0)} · L${NB}${fnum(f.f100 || 0)} <span class="muted">pour 100${NB}g</span></small></span></button><button class="star ${isFav(f) ? 'on' : ''}" data-fav="${src}:${i}" aria-label="Favori">${ic('star')}</button></div>`;
const ideaRow = (I, cur) => `<button class="li" data-id="${I.id}"><span class="lt"><b>${esc(I.n)}</b><small>${macTxt({k: I.kcal, p: I.p, c: I.c, f: I.f})}${I.tags.includes('rapide') ? ' · rapide' : ''}</small></span>${cur === I.id ? ic('check') : ic('plus')}</button>`;
ACT.meal = t => {
  const k = UI.foodDay || today(), s = t.dataset.s, mo = FAM_MOMENTS.find(x => x[0] === s), veg = prof().veg;
  const cur = () => (FS.get('meals', k) || {})[s] || {};
  const noEat = famAvoid(), ideas = FAM_MEALS.filter(m => m[2] === mo[2] && (!veg || m[4].includes('vege')) && !noEat(m[1])).map(m => MEALF[m[0]]);
  let RC = [], q = '', res = [], loc = [], busy = false, err = '', ctl = null, deb = 0, F = [], net = '', more = false, mine = [];
  const put = v => { const m = FS.get('meals', k) || {}, n = {...m}; if (v && !famMealEmpty(v)) n[s] = v; else delete n[s]; FS.put('meals', k, n); };
  const inMeal = () => { const c = cur(), I = c.id && MEALF[c.id], base = I ? famMealName({id: c.id, q: c.q}) : c.txt || '', L = famFoods(c);
    if (!base && !L.length) return '';
    return `<div class="inmeal"><p class="kick f">Dans ce repas</p><p class="imtot num">${macTxt(famMealMac(c))}</p>
      ${base ? `<div class="chip-f"><span>${esc(base)}</span><button data-rmbase aria-label="Retirer">${ic('close')}</button></div>` : ''}
      ${L.map((f, i) => `<div class="chip-f"><span>${esc(f.n)} <small>${u(f.g, 'g')}${f.st ? ' pesé ' + f.st : ''} · ${f.kcal}${NB}kcal</small></span><button data-rmf="${i}" aria-label="Retirer">${ic('close')}</button></div>`).join('')}</div>`; };
  const results = () => {
    if (!q.trim()) {
      F = favs(); const fk = new Set(F.map(favId)); RC = recents().filter(f => !fk.has(favId(f)));
      return `${F.length ? `<p class="kick g">${ic('star')} Mes favoris et mes courses</p><div class="list">${F.map((f, i) => foodRow(f, i, 'fav')).join('')}</div>` : `<p class="tiny muted favhint">${ic('star')} Cherche un aliment, puis touche l'étoile : il restera ici, en haut. Les produits de tes courses (bouton scanner en haut) y sont aussi.</p>`}
        ${RC.length ? `<p class="kick" style="margin-top:10px">${ic('clock')} Cherchés récemment</p><div class="list">${RC.map((f, i) => foodRow(f, i, 'rec')).join('')}</div>` : ''}
        <p class="kick" style="margin-top:10px">Idées de ${esc(mo[1].toLowerCase())}</p><div class="list">${ideas.map(I => ideaRow(I, cur().id)).join('')}</div>`;
    }
    const W = fwords(q), hit = n => W.every(w => (' ' + fkey(n)).includes(w));
    mine = famFind(q, favs(), 6); const mk = new Set(mine.map(favId));
    const all = famFind(q).filter(f => !mk.has(favId(f))); loc = all.slice(0, more ? 60 : 12); const li = ideas.filter(I => hit(I.n));
    const qq = esc(q.trim());
    const netBlock = q.trim().length < 2 ? '' : busy ? `<div class="list">${[0, 1, 2, 3].map(() => '<div class="li skel"><span class="fimg"></span><span class="lt"><i></i><i></i></span></div>').join('')}</div><p class="tiny muted" style="margin-top:6px">On cherche « ${qq} » sur Internet…</p>`
      : err ? `<p class="small muted" style="padding:8px 2px">${esc(err)}</p><button class="btn soft wide" data-net>${ic('search')} Réessayer</button>`
      : net === q.trim() && res.length ? `<div class="list">${res.map((f, i) => foodRow(f, i, 'res')).join('')}</div>`
      : net === q.trim() ? `<p class="small muted" style="padding:8px 2px">Rien trouvé sur Internet pour « ${qq} ». Essaie un autre mot, ou note-le toi-même.</p>`
      : `<button class="btn soft wide netbtn" data-net>${ic('search')} Chercher « ${qq} » sur Internet</button>`;
    return `${mine.length ? `<p class="kick g">${ic('star')} Mes aliments</p><div class="list">${mine.map((f, i) => foodRow(f, i, 'mine')).join('')}</div>` : ''}
      ${loc.length ? `<p class="kick" ${mine.length ? 'style="margin-top:10px"' : ''}>Aliments</p><div class="list">${loc.map((f, i) => foodRow(f, i, 'loc')).join('')}</div>
        ${!more && all.length > 12 ? `<button class="link" data-more style="margin-top:6px">Voir plus d'aliments (${all.length > 60 ? '60' : all.length})</button>` : ''}` : ''}
      ${li.length ? `<p class="kick" style="margin-top:10px">Idées de plats</p><div class="list">${li.map(I => ideaRow(I, cur().id)).join('')}</div>` : ''}
      ${q.trim().length >= 2 && !loc.length && !mine.length && !li.length && !busy && net !== q.trim() && !err ? `<p class="small muted" style="padding:8px 2px">Pas dans la base de l'appli. On regarde sur Internet.</p>` : ''}
      <p class="kick" style="margin-top:12px">${ic('search')} Sur Internet <span class="muted" style="font-weight:600;text-transform:none;letter-spacing:0">· produits du commerce</span></p>
      ${netBlock}
      ${q.trim().length >= 2 ? `<button class="link" data-manual style="margin-top:10px">${ic('plus')} Pas trouvé ? Le noter moi-même (valeurs de l'emballage)</button>` : ''}
      <p class="tiny muted" style="margin-top:8px">Valeurs pour 100${NB}g : P = protéines, G = glucides, L = lipides. Aliments : table Ciqual (Anses) et aliments de l'appli. Internet : Open Food Facts (base ouverte et gratuite).</p>`;
  };
  const body = () => `<div id="mIn">${inMeal()}</div><div class="srch big">${ic('search')}<input type="search" id="fq" placeholder="Chercher : pomme, riz, yaourt…" autocomplete="off" enterkeyhint="search" aria-label="Chercher un aliment"></div><div class="sauces"><p class="kick">${ic('drop')} Sauce, huile</p><div class="sch">${SAUCES.map((f, i) => `<button data-sauce="${i}">${esc(f.n)}</button>`).join('')}</div></div><div id="fRes">${results()}</div>`;
  const o = sheet({title: `${mo[1]} · ${esc(drel(k))}`, cls: 'tall', body: body(), foot: '<button class="btn" data-done>Terminé</button>'});
  const reRes = () => { const r = o.sh.querySelector('#fRes'); if (r) r.innerHTML = results(); };
  const reIn = () => { const r = o.sh.querySelector('#mIn'); if (r) r.innerHTML = inMeal(); };
  // Chercher sur Internet (bouton) : Open Food Facts. Tout seul aussi quand la base de l'appli ne trouve rien.
  const search = async () => {
    const qq = q.trim(); if (qq.length < 2) { busy = false; res = []; return reRes(); }
    ctl?.abort(); ctl = new AbortController(); busy = true; err = ''; reRes();
    const tm = setTimeout(() => ctl.abort('time'), 12000), my = ctl;
    try {
      const L = await offSearch(qq, my.signal); if (qq !== q.trim()) return;
      res = L; net = qq; busy = false;
    } catch (e) {
      if (my.signal.reason !== 'time' && e.name === 'AbortError') return;
      busy = false; res = []; net = '';
      err = navigator.onLine === false ? 'Pas de réseau : les aliments de l\'appli et tes favoris marchent toujours.' : 'Internet ne répond pas pour l\'instant. Réessaie dans un moment.';
    } finally { clearTimeout(tm); }
    reRes();
  };
  const addFood = f => foodQty(f, food => { recentAdd(f); const c = cur(); put({...c, foods: [...famFoods(c), food]}); reIn(); reRes(); toast(`${food.n} ajouté`); });
  o.sh.querySelector('#fq').addEventListener('input', e => {
    const was = !!q.trim(); q = e.target.value; clearTimeout(deb);
    if (!!q.trim() !== was || !q.trim()) { res = []; busy = !!q.trim(); err = ''; const r = o.sh.querySelector('#fRes'); r.classList.remove('swap'); void r.offsetWidth; r.classList.add('swap'); }
    more = false; net = ''; res = []; err = ''; busy = false; ctl?.abort();
    reRes();
    // La base de l'appli ne trouve rien : on cherche sur Internet tout seul.
    deb = setTimeout(() => { if (q.trim().length >= 3 && !famFind(q, famAll(), 1).length && !famFind(q, favs(), 1).length) search(); }, 700);
  });
  const pickList = src => src === 'fav' ? F : src === 'rec' ? RC : src === 'loc' ? loc : src === 'mine' ? mine : res;
  o.sh.addEventListener('click', e => {
    if (e.target.closest('[data-done]')) return o.close();
    if (e.target.closest('[data-net]')) { clearTimeout(deb); buzz(6); search(); return; }
    if (e.target.closest('[data-more]')) { more = true; buzz(5); reRes(); return; }
    if (e.target.closest('[data-manual]')) { manualFood({q: q.trim()}, f => { favToggle(f, true); addFood(f); }, 'Continuer'); return; }
    const st = e.target.closest('[data-fav]'); if (st) { const [src, i] = st.dataset.fav.split(':'), f = pickList(src)[Number(i)]; if (!f) return; const on = !isFav(f); favToggle(f, on); st.classList.toggle('on', on); st.classList.remove('pop'); void st.offsetWidth; st.classList.add('pop'); buzz(on ? [8, 30, 8] : 6); toast(on ? 'Gardé dans tes favoris' : 'Retiré des favoris'); if (!q.trim() && !on) setTimeout(reRes, 300); return; }
    const sc = e.target.closest('[data-sauce]'); if (sc) { const f = SAUCES[Number(sc.dataset.sauce)]; sauceQty(f, food => { const c = cur(); put({...c, foods: [...famFoods(c), food]}); reIn(); toast(`${food.n} ajouté`); }); return; }
    const fp = e.target.closest('[data-fsrc]'); if (fp) { const f = pickList(fp.dataset.fsrc)[Number(fp.dataset.fi)]; if (f) addFood(f); return; }
    const b = e.target.closest('[data-id]'); if (b) { const I = MEALF[b.dataset.id]; ideaQty(I, cur().id === I.id ? Number(cur().q) || 1 : 1, q2 => { const c = cur(); put({...c, id: I.id, q: q2, txt: undefined, p: undefined, kcal: undefined}); reIn(); reRes(); toast(`${I.n} ajouté`); }); return; }
    if (e.target.closest('[data-rmbase]')) { const c = cur(); put({...c, id: undefined, q: undefined, txt: undefined, p: undefined, kcal: undefined}); buzz(6); reIn(); reRes(); return; }
    const rf = e.target.closest('[data-rmf]'); if (rf) { const c = cur(), L = famFoods(c).filter((_, i) => i !== Number(rf.dataset.rmf)); put({...c, foods: L}); buzz(6); reIn(); }
  });
};
// Les sauces et huiles : un geste, une cuillère. Pas de grammes à taper.
const SAUCES = FAM_SAUCES.map(id => FAM_BASE.find(f => f.id === 'b_' + id)).filter(Boolean);
// Sur ordinateur, la ligne des sauces glisse aussi : à la molette ou en tirant avec la souris.
document.addEventListener('wheel', e => { const r = e.target.closest?.('.sch'); if (!r || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; r.scrollLeft += e.deltaY; e.preventDefault(); }, {passive: false});
document.addEventListener('pointerdown', e => {
  const r = e.target.closest?.('.sch'); if (!r || e.pointerType !== 'mouse') return;
  const x0 = e.clientX, s0 = r.scrollLeft; let moved = false;
  const mv = ev => { const d = ev.clientX - x0; if (Math.abs(d) > 4) moved = true; r.scrollLeft = s0 - d; };
  const up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); if (moved) r.addEventListener('click', ev => { ev.stopPropagation(); ev.preventDefault(); }, {capture: true, once: true}); };
  addEventListener('pointermove', mv); addEventListener('pointerup', up);
});
function sauceQty(f, done) {
  const t = f.sv || 15, Q = [['1 c. à café', Math.round(t / 3)], ['1 c. à soupe', t], ['2 c. à soupe', 2 * t], ['3 c. à soupe', 3 * t]];
  const mk = g => ({n: f.n, base: true, ref: 'cru', k100: f.k100, p100: f.p100, c100: f.c100 || 0, f100: f.f100 || 0, g, st: '', kcal: Math.round(f.k100 * g / 100), p: r1(f.p100 * g / 100), c: r1((f.c100 || 0) * g / 100), f: r1((f.f100 || 0) * g / 100), id: f.id});
  const o = sheet({title: esc(f.n), body: `<p class="kick">Combien ?</p><div class="spq">${Q.map(([l, g]) => `<button data-g="${g}"><b>${l}</b><small>${g}${NB}g · ${mk(g).kcal}${NB}kcal</small></button>`).join('')}</div>`});
  o.sh.addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (!b) return; buzz(8); o.close(); done(mk(Number(b.dataset.g))); });
}
// Une idée de plat : on choisit la portion tout de suite (½, 1, 1½, 2), les valeurs suivent.
function ideaQty(I, q0, done) {
  let q = q0;
  const tot = () => ({k: Math.round(I.kcal * q), p: Math.round(I.p * q), c: Math.round((I.c || 0) * q), f: Math.round((I.f || 0) * q)});
  const nums = () => { const t = tot(); return `<div><b class="num">${fbig(t.k)}</b><small>kcal</small></div><div><b class="num">${t.p}</b><small>protéines</small></div><div><b class="num">${t.c}</b><small>glucides</small></div><div><b class="num">${t.f}</b><small>lipides</small></div>`; };
  const o = sheet({title: esc(I.n), body: `<div class="qty-top q4" id="iq">${nums()}</div><p class="kick" style="margin-top:12px">Quelle portion ?</p>
    <div class="sg" id="ip">${FAM_Q.map(([v, l]) => `<button class="${v === q ? 'on' : ''}" data-q="${v}">${l}</button>`).join('')}</div><p class="tiny muted" style="margin-top:8px">1 portion = une assiette normale pour un adulte. Valeurs en grammes, à peu près.</p>`,
    foot: '<button class="btn go" data-ok>Ajouter au repas</button>'});
  o.sh.addEventListener('click', e => {
    const b = e.target.closest('[data-q]'); if (b) { q = Number(b.dataset.q); buzz(5); $$('#ip button', o.sh).forEach(c => c.classList.toggle('on', c === b)); o.sh.querySelector('#iq').innerHTML = nums(); return; }
    if (e.target.closest('[data-ok]')) { o.close(); buzz(12); done(q); }
  });
}
// Cru ou cuit : à la cuisson, les féculents boivent de l'eau (ils pèsent plus lourd), la viande et le poisson en perdent.
// Poids cuit = poids cru × coefficient (repères courants, tables de rendement à la cuisson de l'USDA et du CIQUAL).
const FAM_COOK = [[/p[aâ]tes|spaghetti|tagliatell|penne|fusilli|macaroni|coquillette|nouille|lasagne/, 2.4], [/\briz\b/, 2.6], [/quinoa/, 2.7],
  [/boulgour|semoule|couscous|ebly|\bble\b|blé/, 2.4], [/lentille/, 2.5], [/pois chiche|haricots? (rouge|blanc|sec)|flageolet|pois casse/, 2.3],
  [/poulet|dinde|volaille|canard/, 0.75], [/steak|boeuf|bœuf|veau|hach[eé]|r[oô]ti/, 0.75], [/porc|c[oô]te|saucisse|agneau/, 0.72],
  [/saumon|truite|cabillaud|colin|merlu|lieu|poisson|crevette|dorade|sardine fra/, 0.8], [/champignon/, 0.6], [/[eé]pinard/, 0.35]];
const cookFx = f => { const n = fold(String(f.n || '').replace(/œ/gi, 'oe')); return (FAM_COOK.find(([re]) => re.test(n)) || [0, 1])[1]; };
// Les valeurs pour 100 g de l'aliment sont-elles données cuites ou crues ? « cuit » dans le nom : cuites. Sinon : crues (comme vendu).
const cookRef = f => f.ref || (/\bcuit(e|s|es)?\b/.test(fold(f.n || '')) ? 'cuit' : 'cru');
// Ce que vaut 100 g pesés dans l'état choisi (st), à partir des valeurs données dans l'état de référence.
const cookMul = (f, st) => { const fx = cookFx(f), ref = cookRef(f); return st === ref || fx === 1 ? 1 : st === 'cuit' ? 1 / fx : fx; };
// La quantité d'un aliment : on tape les grammes tout de suite ; calories, protéines, glucides et lipides suivent.
function foodQty(f, done) {
  let st = f.st || (cookFx(f) === 1 ? cookRef(f) : 'cru');
  // La portion habituelle, dans l'état choisi : 180 g de pâtes cuites, c'est environ 75 g crues.
  const svFor = () => f.sv ? Math.max(5, Math.round(f.sv / cookMul(f, st) / 5) * 5) : null;
  let g = f.g || svFor() || 100;
  const tot = () => { const m = cookMul(f, st) * g / 100; return {kcal: Math.round(f.k100 * m), p: r1(f.p100 * m), c: r1((f.c100 || 0) * m), f: r1((f.f100 || 0) * m)}; };
  const cookNote = () => cookFx(f) === 1 ? 'Cet aliment garde à peu près son poids à la cuisson : les valeurs ne changent pas.'
    : cookFx(f) > 1 ? `Cuit, il pèse environ ${fnum(cookFx(f))} fois son poids cru : il a bu de l'eau. Les valeurs sont recalculées.`
    : `Cuit, il perd environ ${Math.round(100 * (1 - cookFx(f)))} % de son poids : de l'eau. Les valeurs sont recalculées.`;
  const chips = () => [...new Set([svFor(), 50, 100, 150, 200].filter(Boolean))].slice(0, 5);
  const chipsHtml = () => chips().map(v => `<button class="${v === g ? 'on' : ''}" data-g="${v}">${v === svFor() ? esc(f.svn || '1 portion') + '<small>' + v + ' g</small>' : v + '<small>g</small>'}</button>`).join('');
  const nums = () => { const t = tot(); return `<div><b class="num">${t.kcal}</b><small>kcal</small></div><div><b class="num">${fnum(t.p)}</b><small>protéines</small></div><div><b class="num">${fnum(t.c)}</b><small>glucides</small></div><div><b class="num">${fnum(t.f)}</b><small>lipides</small></div>`; };
  const o = sheet({title: esc(f.n), body: `${f.b ? `<p class="small muted" style="margin-top:-8px">${esc(f.b)}</p>` : ''}
    <div class="qty-top q4">${f.img ? `<img src="${esc(f.img)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">` : ''}<div class="qn" id="qN">${nums()}</div></div>
    <p class="kick" style="margin-top:12px">Combien de grammes ?</p>
    <div class="stepper"><button class="iconbtn" data-d="-10" aria-label="Moins">${ic('minus')}</button><input id="qg" type="number" inputmode="numeric" min="1" max="2000" value="${g}" aria-label="Grammes"><span class="unit">g</span><button class="iconbtn" data-d="10" aria-label="Plus">${ic('plus')}</button></div>
    <div class="sg" id="qc" style="margin-top:4px">${chipsHtml()}</div>
    <p class="kick" style="margin-top:14px">Pesé comment ?</p>
    <div class="sg cook" id="qk"><button class="${st === 'cru' ? 'on' : ''}" data-st="cru">Cru</button><button class="${st === 'cuit' ? 'on' : ''}" data-st="cuit">Cuit</button></div>
    <p class="tiny muted" id="qkn" style="margin-top:6px">${cookNote()}</p>
    <p class="tiny muted" style="margin-top:10px">Pour 100${NB}g ${cookRef(f) === 'cuit' ? 'cuits' : 'crus'} : ${f.k100}${NB}kcal · P${NB}${fnum(f.p100)} · G${NB}${fnum(f.c100 || 0)} · L${NB}${fnum(f.f100 || 0)}.</p>
    <button class="favbtn ${isFav(f) ? 'on' : ''}" data-favq>${ic('star')}<span>${isFav(f) ? 'Dans mes favoris' : 'Garder en favori'}</span></button>`,
    foot: '<button class="btn go" data-ok>Ajouter au repas</button>'});
  const inp = o.sh.querySelector('#qg');
  setTimeout(() => { try { inp.focus({preventScroll: true}); inp.select(); } catch (e) {} }, 350);
  const upd = fromInput => { o.sh.querySelector('#qN').innerHTML = nums(); if (!fromInput) inp.value = g; $$('#qc button', o.sh).forEach(c => c.classList.toggle('on', Number(c.dataset.g) === g)); };
  const ok = () => { if (!(g > 0)) { inp.focus(); return toast('Écris une quantité.'); } const t = tot(); o.close(); buzz(12); done({n: f.n, b: f.b, code: f.code, base: f.base, ref: cookRef(f), k100: f.k100, p100: f.p100, c100: f.c100 || 0, f100: f.f100 || 0, sv: f.sv, svn: f.svn, g, st, kcal: t.kcal, p: t.p, c: t.c, f: t.f}); };
  inp.addEventListener('input', e => { g = clamp(Math.round(Number(e.target.value) || 0), 0, 2000); upd(true); });
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') ok(); });
  o.sh.addEventListener('click', e => {
    const d = e.target.closest('[data-d]'); if (d) { g = clamp(g + Number(d.dataset.d), 5, 2000); buzz(5); return upd(); }
    const c = e.target.closest('[data-g]'); if (c) { g = Number(c.dataset.g); buzz(5); return upd(); }
    const ck = e.target.closest('[data-st]'); if (ck) { st = ck.dataset.st; buzz(5); $$('#qk button', o.sh).forEach(b => b.classList.toggle('on', b === ck)); o.sh.querySelector('#qkn').textContent = cookNote(); o.sh.querySelector('#qc').innerHTML = chipsHtml(); return upd(); }
    const fb = e.target.closest('[data-favq]'); if (fb) { const on = !isFav(f); favToggle(f, on); fb.classList.toggle('on', on); fb.querySelector('span').textContent = on ? 'Dans mes favoris' : 'Garder en favori'; fb.classList.remove('pop'); void fb.offsetWidth; fb.classList.add('pop'); buzz(on ? [8, 30, 8] : 6); return; }
    if (e.target.closest('[data-ok]')) ok();
  });
}
// Le bouton scanner en haut : mes courses. On scanne un produit : ses valeurs, puis « Ajouter dans mes courses ».
ACT.pantry = () => scanner(f => { const prev = FS.get('foodfav', favId(f)) || null; pantryAdd(f); recentAdd(f); buzz([12, 30, 12]); productSheet(f, null, prev); }, `<button class="btn soft" data-mylist style="width:100%;margin-top:14px">${ic('list')} Voir mes courses</button>`,
  o => { o.sh.querySelector('[data-mylist]').onclick = () => { o.close(); pantryList(); }; });
// La liste de mes courses : les produits que j'ai chez moi. On peut en enlever un, ou en scanner un autre.
function pantryList() {
  const L = () => favs().filter(f => f.buy);
  const body = () => `<p class="small muted" style="margin-top:-6px">Ce que tu as chez toi. « Remplir ce jour » et « Remplir la semaine » choisissent en premier les plats qui les utilisent.</p>
    ${L().length ? `<div class="list">${L().map((f, i) => `<div class="li"><span class="lt"><b>${esc(f.n)}</b><small>${f.k100}${NB}kcal · P${NB}${fnum(f.p100)} · G${NB}${fnum(f.c100 || 0)} · L${NB}${fnum(f.f100 || 0)} pour 100${NB}g</small></span><button class="iconbtn" data-prm="${i}" aria-label="Enlever de mes courses">${ic('close')}</button></div>`).join('')}</div>` : '<p class="tiny muted">Rien pour l\'instant. Scanne ce que tu as acheté.</p>'}`;
  const o = sheet({title: 'Mes courses', cls: 'tall', body: body(), foot: `<button class="btn go" data-scan>${ic('scan')} Scanner un produit</button>`});
  o.sh.addEventListener('click', e => {
    if (e.target.closest('[data-scan]')) { o.close(); return ACT.pantry(); }
    const r = e.target.closest('[data-prm]'); if (r) { const f = L()[Number(r.dataset.prm)]; if (f) { pantryAdd(f, false); buzz(6); o.sh.querySelector('.sh-b').innerHTML = body(); } }
  });
}
// Un produit scanné : les calories en haut, puis protéines, glucides, lipides (pour 100 g) ; et « Ajouter dans mes courses ».
// Après un scan, le produit est déjà dans mes courses et mes favoris. « Ne pas l'ajouter » l'enlève (sauf s'il y était déjà avant).
function productSheet(f, after, prev) {
  const had = !!prev?.buy;
  const o = sheet({title: esc(f.n), body: `${f.b ? `<p class="small muted" style="margin-top:-8px">${esc(f.b)}</p>` : ''}
    <div class="prodk"><b class="num">${f.k100}</b><span>kcal pour 100${NB}g</span></div>
    <div class="qty-top q3"><div><b class="num">${fnum(f.p100)}</b><small>protéines</small></div><div><b class="num">${fnum(f.c100 || 0)}</b><small>glucides</small></div><div><b class="num">${fnum(f.f100 || 0)}</b><small>lipides</small></div></div>
    <p class="tiny muted" style="margin-top:8px">En grammes, pour 100${NB}g. Source : Open Food Facts.</p>`,
    foot: `<div class="pchoice"><button class="btn soft" data-no>${had ? 'L\'enlever' : 'Ne pas l\'ajouter'}</button><button class="btn go" data-ok>${ic('check')} Gardé</button></div><p class="tiny muted" style="text-align:center;margin-top:8px">${had ? 'Il était déjà' : 'Il est ajouté'} dans tes courses et tes favoris.</p>`});
  o.sh.querySelector('[data-ok]').onclick = () => { o.close(); after?.(); };
  o.sh.querySelector('[data-no]').onclick = () => { const id = favId(f); if (had) pantryAdd(f, false); else if (prev) FS.put('foodfav', id, prev); else FS.del('foodfav', id); FS.put('flag', 'frecent', {items: recents().filter(x => favId(x) !== id), at: Date.now()}); buzz(6); toast('Pas ajouté à tes courses ni à tes favoris'); o.close(); after?.(); };
}
// Le lecteur de code-barres. Deux lecteurs : celui du téléphone (BarcodeDetector), s'il sait lire les codes des aliments,
// sinon ZXing (libre, gratuit), rangé avec l'appli (bd-ponyfill.js + zxing_reader.wasm) : il marche sur tous les téléphones.
let BD_LOAD = null;
function famZxing() {
  if (!BD_LOAD) BD_LOAD = new Promise((res, rej) => {
    const s = document.createElement('script'); s.src = 'bd-ponyfill.js?v=24';
    s.onload = () => { try { BarcodeDetectionAPI.setZXingModuleOverrides({locateFile: (p, pre) => p.endsWith('.wasm') ? new URL('zxing_reader.wasm', location.href).href : pre + p}); res(new BarcodeDetectionAPI.BarcodeDetector({formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e']})); } catch (e) { rej(e); } };
    s.onerror = rej; document.head.append(s);
  }).catch(e => { BD_LOAD = null; throw e; });
  return BD_LOAD;
}
async function famNativeBD() {
  try {
    if (!('BarcodeDetector' in window)) return null;
    const f = await BarcodeDetector.getSupportedFormats();
    return f.includes('ean_13') ? new BarcodeDetector({formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e'].filter(x => f.includes(x))}) : null;
  } catch (e) { return null; }
}
async function offProduct(code) {
  const r = await fetch(`${OFF}/api/v2/product/${encodeURIComponent(code)}.json?fields=${OFF_F}`);
  if (r.status === 404) return null; if (!r.ok) throw new Error(r.status);
  const j = await r.json(); if (!(j.status === 1 || j.product)) return null;
  const f = offFood({...j.product, code}); if (f) return f;
  // Le produit est connu mais sans ses valeurs : on garde son nom, la personne recopie les valeurs de l'emballage.
  const p = j.product || {}, n = (p.product_name_fr || p.product_name || p.generic_name_fr || '').trim();
  return n ? {partial: true, code: String(code), n: n.slice(0, 60), b: String(p.brands || '').split(',')[0].trim().slice(0, 30)} : null;
}
// Le scanner : plein écran, sans animation qui gêne la vidéo. La caméra arrière principale ; si l'image reste noire
// (certains téléphones donnent d'abord un autre objectif), on passe tout seul à la caméra suivante.
function scanner(done, extra, ready) {
  let stream = null, alive = true, found = false, det = null, nat = null, zx = null, tries = 0, cams = [], camI = -1, dark = 0, t0 = 0, tickT = 0;
  const sh = el('div', 'scanv');
  sh.innerHTML = `<video playsinline muted autoplay></video>
    <div class="sv-mask"><div class="frame"><i></i></div></div>
    <div class="sv-top"><button class="iconbtn" data-x aria-label="Fermer">${ic('close')}</button><b>Scanner un aliment</b><button class="iconbtn" data-torch aria-label="Lampe" hidden>${ic('bolt')}</button></div>
    <p class="sv-msg" id="camTxt">On allume la caméra…</p>
    <div class="sv-bot"><p class="kick">Ou tape les chiffres sous le code-barres</p>
      <div class="row" style="gap:8px"><input class="inp" id="bcIn" inputmode="numeric" maxlength="14" placeholder="Ex. 3017620422003" autocomplete="off"><button class="btn sm" data-bc>OK</button></div>
      <p class="tiny" id="bcErr"></p>${extra || ''}</div>`;
  document.body.append(sh); requestAnimationFrame(() => sh.classList.add('on'));
  const stop = () => { stream?.getTracks().forEach(t => t.stop()); stream = null; };
  const o = {sh, closed: false, close() {
    if (o.closed) return; o.closed = true; alive = false; clearTimeout(tickT); stop();
    const i = OV.indexOf(o); if (i >= 0) OV.splice(i, 1); sh.classList.remove('on'); setTimeout(() => sh.remove(), 300); ovSync();
  }};
  OV.push(o); ovSync();
  sh.querySelector('[data-x]').onclick = () => o.close();
  ready?.(o);
  const v = sh.querySelector('video'), txt = m => { const e = sh.querySelector('#camTxt'); if (e) e.textContent = m; }, err = m => { sh.querySelector('#bcErr').textContent = m; };
  const look = async code => {
    if (found || !alive) return; found = true; buzz([15, 40, 15]); sh.classList.add('hit'); txt('Code lu : ' + code + '. On cherche l\'aliment…');
    try {
      const f = await offProduct(code); if (!alive) return;
      if (!f) { o.close(); return manualFood({code}, done); }
      if (f.partial) { o.close(); return manualFood(f, done); }
      o.close(); done(f);
    } catch (e) { found = false; sh.classList.remove('hit'); txt('Pas de réseau : vérifie ta connexion, puis vise à nouveau le code.'); }
  };
  sh.querySelector('[data-bc]').onclick = () => { const c = sh.querySelector('#bcIn').value.replace(/\D/g, ''); if (c.length < 8) return err('Le code a 8 ou 13 chiffres.'); err(''); look(c); };
  sh.querySelector('#bcIn').onkeydown = e => { if (e.key === 'Enter') sh.querySelector('[data-bc]').click(); };
  const torchB = sh.querySelector('[data-torch]'); let torch = false;
  torchB.onclick = async () => { const tr = stream?.getVideoTracks()[0]; if (!tr) return; torch = !torch; try { await tr.applyConstraints({advanced: [{torch}]}); torchB.classList.toggle('on', torch); } catch (e) { torchB.hidden = true; } };
  // La zone du cadre, en pixels de la vidéo, recopiée dans une petite image : c'est elle qu'on lit (plus rapide, plus sûr).
  const cv = document.createElement('canvas'), g = cv.getContext('2d', {willReadFrequently: true});
  const grab = () => {
    const W = v.videoWidth, H = v.videoHeight; if (!W || !H) return null;
    const cw = Math.round(W * .86), chh = Math.round(H * .5), sx = (W - cw) / 2, sy = (H - chh) / 2, sc = Math.min(1, 960 / cw);
    cv.width = Math.round(cw * sc); cv.height = Math.round(chh * sc); g.drawImage(v, sx, sy, cw, chh, 0, 0, cv.width, cv.height); return cv;
  };
  const lum = () => { try { const d = g.getImageData(0, 0, Math.min(cv.width, 64), Math.min(cv.height, 32)).data; let s = 0; for (let i = 0; i < d.length; i += 4) s += d[i] + d[i + 1] + d[i + 2]; return s / (d.length / 4) / 3; } catch (e) { return 255; } };
  const camList = async () => { try { const L = (await navigator.mediaDevices.enumerateDevices()).filter(d => d.kind === 'videoinput'); const back = d => /back|rear|arri|environment|0, facing back/i.test(d.label); const num = d => Number((d.label.match(/(\d+)/) || [0, 99])[1]); return [...L.filter(back).sort((a, b) => num(a) - num(b)), ...L.filter(d => !back(d))]; } catch (e) { return []; } };
  const open = async id => {
    stop(); sh.classList.remove('live');
    const base = {width: {ideal: 1280}, height: {ideal: 720}};
    stream = await navigator.mediaDevices.getUserMedia({audio: false, video: id ? {...base, deviceId: {exact: id}} : {...base, facingMode: {ideal: 'environment'}}});
    if (!alive) return stop();
    const tr = stream.getVideoTracks()[0];
    try { const cap = tr.getCapabilities?.() || {}; if (cap.focusMode?.includes('continuous')) await tr.applyConstraints({advanced: [{focusMode: 'continuous'}]}); torchB.hidden = !cap.torch; } catch (e) {}
    v.muted = true; v.setAttribute('playsinline', ''); v.srcObject = stream;
    await new Promise(r => { if (v.readyState >= 1) return r(); v.onloadedmetadata = r; setTimeout(r, 3000); });
    await v.play().catch(() => {});
    sh.classList.add('live'); dark = 0; t0 = performance.now(); txt('Place le code-barres dans le cadre, à 10 ou 15 cm.');
    if (!cams.length) { cams = await camList(); const cur = tr.getSettings?.().deviceId; camI = Math.max(0, cams.findIndex(c => c.deviceId === cur)); }
  };
  const next = async () => {   // image noire : l'objectif suivant
    if (++tries >= Math.max(2, cams.length)) { txt('La caméra reste noire. Ferme d\'autres applis qui l\'utilisent, ou tape les chiffres.'); return false; }
    camI = (camI + 1) % Math.max(1, cams.length); txt('On essaie l\'autre caméra…');
    try { await open(cams[camI]?.deviceId); return true; } catch (e) { return next(); }
  };
  const tick = async () => {
    if (!alive || found) return;
    try {
      const c = v.readyState >= 2 ? grab() : null;
      if (c) {
        if (lum() < 7) { if (++dark > 12) { dark = 0; await next(); } } else dark = 0;
        let r = [];
        if (nat) { try { r = await nat.detect(c); } catch (e) { nat = null; } }
        // Le lecteur du téléphone ne trouve rien depuis 3 secondes : ZXing lit aussi (un tour sur deux).
        if (!r.length && zx && (!nat || performance.now() - t0 > 3000)) r = await zx.detect(c);
        const hit = r.find(x => /^\d{8,14}$/.test(x.rawValue || ''));
        if (hit) return look(hit.rawValue);
      } else if (performance.now() - t0 > 4000 && !v.videoWidth) { t0 = performance.now(); await next(); }
    } catch (e) {}
    tickT = setTimeout(tick, 160);
  };
  (async () => {
    famZxing().then(d => { zx = d; }).catch(() => {});
    nat = await famNativeBD();
    if (!navigator.mediaDevices?.getUserMedia) return txt('Caméra indisponible ici : tape les chiffres du code-barres.');
    try { await open(null); }
    catch (e) {
      if (e?.name === 'NotAllowedError') return txt('La caméra est refusée. Autorise-la dans les réglages du téléphone, ou tape les chiffres.');
      try { cams = await camList(); camI = -1; if (!(await next())) return; } catch (x) { return txt('Caméra indisponible : tape les chiffres du code-barres.'); }
    }
    if (!nat) { txt('On prépare le lecteur…'); try { zx = await famZxing(); txt('Place le code-barres dans le cadre, à 10 ou 15 cm.'); } catch (e) { return txt('Le lecteur ne se charge pas (réseau). Tape les chiffres.'); } }
    tick();
  })();
}
// Un produit que la base ne connaît pas (ou sans ses valeurs) : on recopie le nom et les valeurs de l'emballage (pour 100 g).
// Il est ajouté pareil dans mes courses et mes favoris.
function manualFood(f, done, label = 'Ajouter dans mes courses') {
  const o = sheet({title: f.n ? esc(f.n) : 'Produit inconnu', body: `<p class="small muted" style="margin-top:-6px">${f.n ? 'Ce produit est connu, mais sans ses valeurs.' : 'Ce produit n\'est pas encore dans la base.'} Recopie ce qui est écrit sur l'emballage, dans la colonne « pour 100${NB}g ».</p>
    ${f.n ? '' : `<div class="field"><label for="mfN">Son nom</label><input class="inp" id="mfN" maxlength="60" placeholder="Ex. : Yaourt nature" value="${esc(f.q || '')}"></div>`}
    <div class="mf4">${[['k', 'Énergie (kcal)'], ['p', 'Protéines (g)'], ['c', 'Glucides (g)'], ['f', 'Lipides (g)']].map(([k, l]) => `<div class="field"><label for="mf${k}">${l}</label><input class="inp" id="mf${k}" inputmode="decimal" placeholder="0"></div>`).join('')}</div>
    <p class="tiny" id="mfErr" style="color:var(--r)"></p>`, foot: `<button class="btn go" data-ok>${label}</button>`});
  const num = id => Number(String(o.sh.querySelector('#mf' + id)?.value || '').replace(',', '.'));
  o.sh.querySelector('[data-ok]').onclick = () => {
    const n = f.n || String(o.sh.querySelector('#mfN').value || '').trim(), k = num('k');
    if (!n) return (o.sh.querySelector('#mfErr').textContent = 'Écris le nom du produit.');
    if (!(k > 0 && k < 1000)) return (o.sh.querySelector('#mfErr').textContent = 'Écris l\'énergie en kcal (entre 1 et 900).');
    o.close(); done({code: f.code || '', n: n.slice(0, 60), b: f.b || '', k100: Math.round(k), p100: r1(num('p')), c100: r1(num('c')), f100: r1(num('f')), sv: 0, img: ''});
  };
}
// Peser : le poids du jour met à jour les calories et les protéines.
ACT.weigh = () => {
  const p = prof(), last = famWeights().at(-1);
  let v = Number(last?.kg || p.kg || (p.sex === 'f' ? 65 : 75));
  const o = sheet({title: 'Mon poids', body: `<p class="small muted" style="margin-top:-6px">Le matin, après les toilettes, avant de manger : c'est le plus fiable.</p>
    <div class="stepper"><button class="iconbtn" data-d="-0.1" aria-label="Moins">${ic('minus')}</button><input id="wk" type="number" inputmode="decimal" step="0.1" min="30" max="250" value="${fnum(v).replace(',', '.')}" aria-label="Poids en kilos"><span class="unit">kg</span><button class="iconbtn" data-d="0.1" aria-label="Plus">${ic('plus')}</button></div>
    ${famWeights().length > 1 ? `<div class="wlist">${famWeights().slice(-6).reverse().map(w => `<span><b>${fnum(w.kg)}</b><small>${esc(drel(w.id))}</small></span>`).join('')}</div>` : ''}
    <p class="tiny muted" style="margin-top:10px">Le poids bouge chaque jour (eau, repas). Regarde la tendance sur plusieurs semaines.</p>`, foot: '<button class="btn" data-ok>Enregistrer</button>'});
  const inp = o.sh.querySelector('#wk');
  o.sh.addEventListener('click', e => { const d = e.target.closest('[data-d]'); if (d) { v = Math.round(clamp((Number(inp.value) || v) + Number(d.dataset.d), 30, 250) * 10) / 10; inp.value = v; buzz(4); } });
  o.sh.querySelector('[data-ok]').onclick = () => {
    v = Math.round(Number(String(inp.value).replace(',', '.')) * 10) / 10; if (!(v >= 30 && v <= 250)) { inp.focus(); return toast('Entre 30 et 250 kg'); }
    FS.put('weight', today(), {kg: v, at: Date.now()}); FS.put('profile', 'main', {...prof(), kg: v}); o.close(); buzz(15); toast('Poids noté : ' + u(fnum(v), 'kg') + '. Tes repères sont à jour.');
  };
};
// Mes calories : le calcul expliqué avec des mots simples.
function kcalHtml(kc, p) {
  const P = famProt(p);
  return `<div class="kc"><div class="kc-b" style="animation-delay:.05s"><small>Au repos</small><b class="num" data-count="${kc.bmr}">${fbig(kc.bmr)}</b><span>kcal par jour</span><p>Ce que ton corps brûle même allongé toute la journée : cœur, cerveau, chaleur.</p></div>
    <div class="kc-b" style="animation-delay:.2s"><small>Avec ta journée</small><b class="num" data-count="${kc.day}">${fbig(kc.day)}</b><span>kcal par jour, en moyenne</span><p>Ta façon de bouger chaque jour et tes ${plural(Number(p.freq) || 0, 'séance', 'séances')} par semaine sont comptées.</p></div>
    <div class="kc-b go" style="animation-delay:.35s"><small>Ton repère</small><b class="num" data-count="${kc.tgt}">${fbig(kc.tgt)}</b><span>kcal par jour</span><p>${esc(kc.why.charAt(0).toUpperCase() + kc.why.slice(1))}. Les jours de sport, ce chiffre monte avec ce que tu as fait.</p></div>
    ${P ? `<div class="kc-b pr" style="animation-delay:.5s"><small>Tes protéines</small><b class="num" data-count="${P.min}">${P.min}</b><span>g par jour au minimum</span><p>Pour garder ton muscle. Pour en prendre avec tes séances : <b>${P.goal}${NB}g</b>. Au-delà, ça n'aide presque plus (49 études, près de 2 000 personnes).</p></div>` : ''}</div>`;
}
ACT['kcal-info'] = () => {
  const p = prof(), kc = famKcal();
  const o = sheet({title: 'Mes calories', body: kc ? `${kcalHtml(kc, p)}<p class="tiny muted" style="margin-top:12px">Calcul : formule de Mifflin-St Jeor (poids ${u(fnum(p.kg), 'kg')}, taille ${u(p.cm, 'cm')}, ${p.age} ans). C'est une estimation : si ton poids ne bouge pas comme prévu pendant 3 semaines, ajuste de 100 à 200 kcal. Protéines : 1,2 g par kilo au minimum, 1,6 pour prendre du muscle${p.goal === 'gras' ? ' (1,8 pour perdre du gras)' : ''}. Si tu as un souci aux reins, demande d'abord à ton médecin.</p><button class="btn soft" data-fix style="margin-top:12px">Changer ma taille ou ma journée</button>`
    : `<p class="muted">Pour calculer tes calories, il faut ta taille et ton poids.</p><button class="btn" data-fix style="margin-top:12px">Les ajouter</button>`});
  if (kc) { UI.anim = true; countUp(o.sh); UI.anim = false; }
  o.sh.querySelector('[data-fix]').onclick = () => { o.close(); kcalEdit(); };
};
function kcalEdit() {
  const p = prof(); let cm = Number(p.cm) || (p.sex === 'f' ? 165 : 177), act = Number(p.actlv) || 1.375;
  const o = sheet({title: 'Ma taille et ma journée', body: `<p class="kick">Ta taille</p><div class="stepper"><button class="iconbtn" data-d="-1" aria-label="Moins">${ic('minus')}</button><input id="kcm" type="number" inputmode="numeric" min="120" max="220" value="${cm}" aria-label="Taille en centimètres"><span class="unit">cm</span><button class="iconbtn" data-d="1" aria-label="Plus">${ic('plus')}</button></div>
    <p class="kick" style="margin-top:14px">Ta journée, en dehors du sport</p><div class="opts">${FAM_ACTLV.map(([v, t, d]) => `<button class="opt ${v === act ? 'on' : ''}" data-v="${v}"><span><b>${esc(t)}</b><small>${esc(d)}</small></span><span class="ck">${ic('check')}</span></button>`).join('')}</div>`, foot: '<button class="btn" data-ok>Enregistrer</button>'});
  o.sh.addEventListener('click', e => { const d = e.target.closest('[data-d]'), v = e.target.closest('[data-v]'); if (d) { const i = o.sh.querySelector('#kcm'); i.value = clamp((Number(i.value) || cm) + Number(d.dataset.d), 120, 220); buzz(4); } if (v) { act = Number(v.dataset.v); $$('.opt', o.sh).forEach(c => c.classList.toggle('on', c === v)); buzz(6); } });
  o.sh.querySelector('[data-ok]').onclick = () => { cm = Number(o.sh.querySelector('#kcm').value); if (!(cm >= 120 && cm <= 220)) return toast('Entre 120 et 220 cm'); const kg = Number(prof().kg) || (prof().sex === 'f' ? 65 : 75); FS.put('profile', 'main', {...prof(), cm, actlv: act, kg}); o.close(); buzz(12); ACT['kcal-info'](); };
}

// ---------- Progrès ----------
// Le calendrier des semaines : une ligne par semaine. Un jour avec une séance qui compte est rouge, un jour repas réussi
// est vert, les deux : la case est coupée en diagonale. Une semaine parfaite est toute violette.
// Les 3 séries : rouge (séances), verte (repas), violette (les deux la même semaine).
function famSeries() {
  const food = !!famFoodDay(today());
  return [['s', 'Séances', famStreak()], ...(food ? [['r', 'Repas', famFoodStreak()], ['g', 'Parfaite', famPerfStreak()]] : [])];
}
const serRow = () => `<div class="sers">${famSeries().map(([k, n, v]) => `<div class="ser ${k} ${v ? 'on' : ''}">${flameSvg(v ? k : 'off')}<b class="num">${v}</b><small>${n}</small></div>`).join('')}</div>`;
function serHero() {
  const S = famSeries(), on = S.filter(x => x[2] > 0), best = S.find(x => x[0] === 'g' && x[2]) || on.sort((a, b) => b[2] - a[2])[0];
  const txt = S.find(x => x[0] === 'g')?.[2] ? 'Séances et repas : tu es en série violette, la plus belle.' : on.length === 2 ? 'Tes deux séries sont allumées. Les deux la même semaine : la flamme devient violette.' : on.length ? `Ta série ${best[1].toLowerCase()} est allumée. Ajoute l'autre pour passer en violet.` : `Atteins ton objectif de la semaine pour allumer ta première flamme.`;
  return `<div class="card hero tap ser-h" data-act="cal"><div class="kick">${ic('flame')} Mes séries · voir mes semaines</div>${serRow()}<p class="muted small" style="margin-top:10px">${txt}</p></div>`;
}
ACT.bdg = t => { const b = famBadges().find(x => x.id === t.dataset.id); if (!b) return; const how = b.id === 'w4' ? 'Atteins ton objectif de séances 4 semaines de suite.' : b.id === 'r1' ? 'Bats un de tes records : plus lourd, ou plus de répétitions.' : `Fais ${b.id.slice(1)} séance${b.id === 'n1' ? '' : 's'}.`;
  sheet({title: esc(b.d), body: `<div class="bdgbig sm ${b.on ? '' : 'off'}"><span>${ic(b.i)}</span></div><p class="muted" style="text-align:center">${b.on ? esc(b.why) : 'Pas encore gagné. ' + esc(how)}</p>`}); };
ACT.cal = () => {
  const t = today(), m0 = monday(t), food = !!famFoodDay(t), st = famStart(), L = famLogs();
  const first = monday(L.length ? [st, L[0].date].filter(Boolean).sort()[0] : st || t);
  const nW = Math.min(52, Math.max(6, Math.round(ddiff(m0, first) / 7) + 1));
  const rows = [...Array(nW)].map((_, w) => {
    const mon = dadd(m0, -7 * w), md = famMoveDays(mon), perf = food && famPerfect(mon);
    const sOk = famWeekDone(mon) >= famNeed(), rOk = food && famFoodWeek(mon) >= FAM_FOOD_NEED;
    const cells = [...Array(7)].map((_, i) => {
      const k = dadd(mon, i), L1 = DAYS_S[i].charAt(0); if (k > t) return `<i class="fut">${L1}</i>`;
      const a = !!md[k], b = food && !!famFoodDay(k)?.ok;
      return `<i class="${a && b ? 'sr' : a ? 's' : b ? 'r' : ''} ${k === t ? 'td' : ''}">${L1}</i>`;
    }).join('');
    return `<div class="cw ${perf ? 'pf' : ''} ${w === 0 ? 'now' : ''}"><small>${dshort(mon)}</small><div class="cd">${cells}</div><span class="cwf">${perf ? flameSvg('g') : (sOk ? flameSvg('s') : '') + (rOk ? flameSvg('r') : '')}</span></div>`;
  }).reverse().join('');
  const o = sheet({title: 'Mes semaines', cls: 'tall', body: `${serRow()}<div class="cleg"><span><i class="s"></i>Séance</span>${food ? '<span><i class="r"></i>Repas réussis</span><span><i class="sr"></i>Les deux</span><span><i class="pf"></i>Semaine parfaite</span>' : ''}</div>
    <div class="wcal">${rows}</div>
    <p class="small muted" style="margin-top:12px">Chaque semaine réussie ajoute une flamme à ta série. Une semaine ratée, et la série repart de zéro.</p>`});
  // Sa semaine est la dernière, tout en bas : on y arrive directement, le passé est au-dessus.
  setTimeout(() => { const n = o.sh.querySelector('.cw.now'); n?.scrollIntoView({block: 'end'}); }, 60);
};
// Les badges : chacun son icône (dessinée, pas d'emoji).
const BADGES = [[1, 'seed', 'Première'], [5, 'flame', '5 séances'], [10, 'bolt', '10 séances'], [25, 'medal', '25 séances'], [50, 'rocket', '50 séances'], [100, 'crown', '100 séances']];
// Tous les badges, avec leur condition et pourquoi on les gagne (pour la page de félicitations).
function famBadges() {
  const L = famLogs(), n = L.length, recs = L.reduce((a, l) => a + (l.records || []).length, 0), st = famStreak();
  const B = BADGES.map(([v, i, d]) => ({id: 'n' + v, i, d, on: n >= v, why: v === 1 ? 'Ta toute première séance est faite. Le plus dur, c\'est de commencer : c\'est fait.' : `Tu as fait ${v} séances depuis ton début. ${v >= 25 ? 'Peu de gens tiennent aussi longtemps : tu en fais partie.' : 'La régularité, c\'est ce qui fait progresser.'}`,
    next: v === 100 ? 'Tu as tous les badges de séances. Respect.' : `Prochain badge : ${BADGES.find(b => b[0] > v)?.[2] || ''}.`}));
  B.push({id: 'w4', i: 'cal', d: '4 semaines', on: st >= 4, why: '4 semaines de suite avec ton objectif de séances atteint. Un mois sans lâcher : c\'est devenu une habitude.', next: 'Garde ta flamme rouge allumée.'});
  B.push({id: 'r1', i: 'trophy', d: '1er record', on: recs > 0, why: 'Tu as battu un de tes records : plus lourd, ou plus de répétitions qu\'avant. Ton corps progresse.', next: 'Chaque record battu te rend plus fort.'});
  return B;
}
// Un badge gagné : une page s'ouvre, la première fois qu'on revient dans l'appli après l'avoir gagné.
function badgeCheck() {
  const B = famBadges(), had = FS.get('flag', 'badges'), on = B.filter(b => b.on).map(b => b.id);
  if (!had) { FS.put('flag', 'badges', {ids: on}); return null; }        // la 1re fois : on retient sans fêter le passé
  const nw = B.find(b => b.on && !had.ids.includes(b.id)); if (!nw) return null;
  FS.put('flag', 'badges', {ids: [...had.ids, nw.id]});
  return () => badgeMoment(nw);
}
function badgeMoment(b) {
  return new Promise(res => {
    $('.fmom')?.remove();
    const w = el('div', 'fmom bdgm'); w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true');
    w.innerHTML = `<div class="fin"><div class="bdgbig"><i class="ring"></i><i class="ring r2"></i><span>${ic(b.i)}</span></div>
      <p class="ffl g"><b>Nouveau badge</b><span>${esc(b.d)}</span></p>
      <h1>Bravo, badge gagné !</h1><p class="muted" style="max-width:32ch">${esc(b.why)}</p><p class="fin-note">${esc(b.next)}</p>
      <button class="btn" data-fx style="margin-top:auto;max-width:420px">Continuer</button></div>`;
    document.body.append(w); requestAnimationFrame(() => w.classList.add('on')); buzz([20, 40, 20, 40, 60]);
    w.querySelector('[data-fx]').onclick = () => { w.classList.add('off'); w.classList.remove('on'); setTimeout(() => { w.remove(); res(); }, 300); };
  });
}
function tProg() {
  const L = famLogs(), n = L.length, min = L.reduce((a, l) => a + (Number(l.min) || 0), 0), ton = L.reduce((a, l) => a + famTonnage(l), 0);
  const recs = L.reduce((a, l) => a + (l.records || []).length, 0), streak = famStreak(), t = today(), parts = [];
  parts.push(serHero());
  parts.push(`<div class="grid2"><div class="kpi"><b data-count="${n}">${n}</b><small>séance${n > 1 ? 's' : ''}</small></div><div class="kpi"><b data-count="${min}">${fbig(min)}</b><small>minutes</small></div><div class="kpi"><b data-count="${Math.round(ton)}">${fbig(ton)}</b><small>kg soulevés</small></div><div class="kpi"><b data-count="${recs}">${recs}</b><small>record${recs > 1 ? 's' : ''}</small></div></div>`);
  const W = [...Array(12)].map((_, i) => { const mon = dadd(monday(t), -7 * (11 - i)); return {mon, c: famWeekCount(mon)}; }), mx = Math.max(famNeed(), ...W.map(w => w.c));
  const MS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'], gl = famNeed();
  const lab = (w, i) => i === 11 ? 'Cette sem.' : (11 - i) % 3 ? '' : `${dparse(w.mon).getDate()} ${MS[dparse(w.mon).getMonth()]}`;
  parts.push(`<div class="card"><div class="kick t">Séances par semaine</div><h3>12 dernières semaines</h3><div class="wch">
    <div class="wpl"><div class="wgl" style="bottom:${Math.round(100 * gl / mx)}%"><em>Objectif ${gl}</em></div><div class="wgl z" style="bottom:0"></div>
    <div class="bars">${W.map((w, i) => `<div><i class="${!w.c ? 'z' : i === 11 ? 'cur' : ''}" style="height:${w.c ? Math.max(6, Math.round(100 * w.c / mx)) : 3}%;animation-delay:${i * 40}ms">${w.c ? `<b>${w.c}</b>` : ''}</i></div>`).join('')}</div></div>
    <div class="wlabs">${W.map((w, i) => `<span>${lab(w, i)}</span>`).join('')}</div></div></div>`);
  const C = [...Array(14)].map((_, i) => { const k = dadd(t, i - 13); return {k, f: famForme(FS.get('check', k))}; }).filter(x => x.f != null);
  if (C.length >= 3) {
    const X = i => 4 + (ddiff(C[i].k, dadd(t, -13)) / 13) * 292, Y = f => 86 - f * 0.8;
    const d = C.map((c, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(c.f).toFixed(1)}`).join(' ');
    const avg = Math.round(C.reduce((a, c) => a + c.f, 0) / C.length);
    parts.push(`<div class="card"><div class="kick r">Forme du jour</div><h3>Moyenne ${avg} sur 14 jours</h3><svg class="spark" viewBox="0 0 300 90" preserveAspectRatio="none"><path class="a" d="${d} L${X(C.length - 1).toFixed(1)} 90 L${X(0).toFixed(1)} 90 Z"/><path class="l" d="${d}" pathLength="1"/></svg></div>`);
  }
  const best = new Map();
  for (const l of L) for (const x of l.items || []) { const b = famBest(x.ex); if (b && EXF[x.ex] && !best.has(x.ex)) best.set(x.ex, b); }
  const top = [...best.entries()].filter(([id]) => EXF[id].unit === 'kg').sort((a, b) => b[1].v - a[1].v).slice(0, 6);
  if (top.length) parts.push(`<div class="card"><div class="kick g">${ic('trophy')} Tes meilleures séries</div><div class="list">${top.map(([id, b]) => `<button class="li" data-act="exhist" data-ex="${id}"><span class="badge g">${ic('trophy')}</span><span class="lt"><b>${esc(EXF[id].n)}</b><small>${b.unit === 'kg' ? u(fkg(b.kg), 'kg') + ' × ' + b.reps : u(b.reps, 'rép.')} · ${esc(drel(b.date))}</small></span>${ic('chevR')}</button>`).join('')}</div></div>`);
  parts.push(`<div class="card"><div class="kick g">Tes badges</div><div class="badges">${famBadges().map(b => `<button class="bdg ${b.on ? 'on' : ''}" data-act="bdg" data-id="${b.id}"><i>${ic(b.i)}</i>${esc(b.d)}</button>`).join('')}</div></div>`);
  if (!n) parts.push(`<div class="empty">${ic('chart')}<p>Fais ta première séance : tes progrès commencent ici.</p></div>`);
  return ['Progrès', parts.join('')];
}
ACT.exhist = t => {
  const e = EXF[t.dataset.ex], H = famHist(e.id).reverse().slice(-12);
  const pts = H.map(h => Math.max(...h.sets.map(s => e1rm(Number(s.kg) || 0, Number(s.reps) || 0))));
  const mx = Math.max(...pts, 1), mn = Math.min(...pts), X = i => H.length > 1 ? 6 + i * 288 / (H.length - 1) : 150, Y = v => 80 - (mx === mn ? 0.5 : (v - mn) / (mx - mn)) * 70;
  sheet({title: esc(e.n), body: `<p class="small muted">Ta force estimée à chaque séance (la charge que tu pourrais soulever une fois).</p>${H.length > 1 ? `<svg class="spark" viewBox="0 0 300 90"><path class="l" pathLength="1" d="${pts.map((v, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join(' ')}"/></svg>` : ''}
    <div class="list">${H.slice().reverse().map(h => `<div class="li"><span class="lt"><b>${esc(drel(h.date))}</b><small>${h.sets.map(s => (Number(s.kg) ? fkg(s.kg) + NB + 'kg×' : '') + s.reps).join(' · ')}</small></span></div>`).join('')}</div>`});
};

// ---------- Tester les flammes : chaque animation, pour voir, sans rien changer aux séances ni aux repas ----------
// Depuis le Profil (rubrique Aide). Rien n'est enregistré : les chiffres de l'essai sont faux, la vraie semaine ne bouge pas.
function flameDemoSeance(step, big) {
  const need = famNeed(), done = famWeekDone(monday(today()));
  const n = big ? need : clamp(Math.min(done, need - 1) + step, step, need - 0.5);   // jamais la flamme pleine : c'est l'essai « objectif atteint »
  const from = clamp((n - step) / need, 0, 1), to = clamp(n / need, 0, 1);
  flameMoment({kind: 's', title: big ? 'Objectif séances atteint !' : step < 1 ? 'Demi-séance !' : 'Séance faite !',
    text: big ? 'Ta semaine est réussie : ta flamme rouge est complète.' : step < 1 ? 'Une séance courte compte pour une demi-séance.' : 'Elle compte pour ta flamme de la semaine.',
    n, need, big, btn: 'OK', lv: [from, to],
    onClose: r => {
      const k = today(); UI.tab = 'train'; UI.trainDay = k; UI.sFly = {k, from, to}; window.scrollTo(0, 0); renderTab(true);
      setTimeout(() => flameFly('s', $('#smini'), r, to, () => { UI.sFly = null; setTimeout(() => renderTab(false), 1400); }), 450);
    }});
}
function flameDemoRepas(big) {
  const need = FAM_FOOD_NEED, n = big ? need : Math.max(1, Math.min(famFoodWeek(monday(today())) + 1, need - 1)), from = (n - 1) / need, to = n / need, k = today();
  if (!famFoodDay(k)) return toast('Le suivi des repas n\'est pas activé.');
  UI.tab = 'food'; UI.foodDay = k; UI.fFly = {k, from}; window.scrollTo(0, 0); renderTab(true);
  setTimeout(() => flameMoment({kind: 'r', title: big ? 'Objectif repas atteint !' : 'Journée repas réussie !',
    text: big ? 'Tes repas de la semaine sont réussis : ta flamme verte est complète.' : 'Tes repas sont dans tes repères : bravo.', n, need, big, btn: 'OK',
    onClose: r => flameFly('r', $('#fmini'), r, to, () => { UI.fFly = null; setTimeout(() => renderTab(false), 1400); })}), 350);
}
const FLAME_DEMOS = [
  ['s', 'Séance qui compte', 'La flamme rouge monte, puis va remplir la petite flamme du jour dans Séances.', () => flameDemoSeance(1, false)],
  ['s', 'Demi-séance', 'Une séance courte : la flamme monte de moitié.', () => flameDemoSeance(0.5, false)],
  ['s', 'Objectif séances atteint', 'La flamme rouge se remplit jusqu\'en haut et s\'embrase.', () => flameDemoSeance(1, true)],
  ['r', 'Journée repas réussie', 'La flamme verte monte, puis va remplir la petite flamme du jour dans Repas.', () => flameDemoRepas(false)],
  ['r', 'Objectif repas atteint', 'La flamme verte se remplit jusqu\'en haut et s\'embrase.', () => flameDemoRepas(true)],
  ['g', 'Semaine parfaite', 'Séances et repas réussis la même semaine : la flamme violette.', () => perfMoment()],
  ['b', 'Badge gagné', 'La page de félicitations d\'un nouveau badge.', () => badgeMoment(famBadges().find(b => b.id === 'n5'))]
];
ACT['flame-test'] = () => {
  const o = sheet({title: 'Tester les flammes', body: `<p class="small muted" style="margin:0 0 12px">Touche une animation pour la voir. C'est un essai : tes séances et tes repas ne changent pas.</p>
    <div class="pgrp">${FLAME_DEMOS.map(([k, t, d], i) => `<button class="pr ftest" data-fd="${i}">${k === 'b' ? ic('medal') : flameSvg(k)}<b>${t}<small>${d}</small></b>${ic('play')}</button>`).join('')}</div>`});
  o.sh.addEventListener('click', e => { const b = e.target.closest('[data-fd]'); if (!b) return; buzz(6); closeSheets(); setTimeout(FLAME_DEMOS[Number(b.dataset.fd)][3], 520); });
};

// ---------- Mon compte ----------
const SYNC_TXT = () => { const a = FamAcc.cur(); if (!a) return ''; if (a.local) return BK?.on ? ['f', 'Oscar a activé la synchro : relie ton compte.'] : ['', 'Tes données restent sur ce téléphone pour l\'instant.']; return {ok: ['f', 'Relié à Oscar : tout est envoyé.'], wait: ['g', 'En attente : Oscar doit ajouter ton e-mail.'], offline: ['', 'Pas de réseau : tout part dès le retour du réseau.'], err: ['t', 'La synchro a un souci : elle réessaie toute seule.']}[FamSync.state] || ['', 'Synchro en cours…']; };
// La page Profil : la personne en haut, puis 3 groupes de lignes (Compte, Réglages, Aide). Une ligne = une icône, un mot, une valeur.
const prow = (act, icon, label, val = '', cls = '') => `<button class="pr ${cls}" data-act="${act}">${ic(icon)}<b>${label}</b>${val ? `<span>${val}</span>` : ''}${ic('chevR')}</button>`;
const hhm = h => esc(h.replace(':', ' h '));
function setBody() {
  const a = FamAcc.cur(), p = prof(), [sc, st] = SYNC_TXT() || [], P = famPush();
  const gym = famGym() ? (FAM_GYMS.find(g => g.id === famGym().id) || FAM_GYMS[0]).n : 'À la maison';
  const seg = (act, cur, opts) => `<div class="sg pr-sg">${opts.map(([v, l]) => `<button class="${cur === v ? 'on' : ''}" data-act="${act}" data-v="${v}">${l}</button>`).join('')}</div>`;
  return `<div class="pcard">
      <div class="pav">${esc(initial())}</div>
      <div class="pid"><b>${esc(p.name || a?.name || 'Mon compte')}</b><small>${esc(a?.email || '')}</small></div>
    </div>
    <p class="psync"><span class="tag ${sc}">${a?.local ? 'Téléphone' : 'Synchro'}</span>${esc(st)}</p>
    ${a?.local && BK?.on ? '<button class="btn go" data-act="link">Relier mon compte à Oscar</button>' : ''}
    <p class="pgl">Compte</p>
    <div class="pgrp">
      ${prow('name-edit', 'user', 'Mon prénom', esc(famFirst() || 'À écrire'))}
      ${prow('redo', 'list', 'Modifier mes réponses')}
      ${prow('kcal-info', 'flame', 'Mes calories')}
      ${prow('gym', 'pin', 'Ma salle', esc(gym))}
      ${prow('avoid', 'leaf', 'Je ne mange pas', esc(avoidTxt(p)))}
    </div>
    <p class="pgl">Réglages</p>
    <div class="pgrp">
      ${prow('notif', 'bell', 'Notifications', P.on ? `${hhm(P.ts.s)} · ${hhm(P.ts.r)}` : 'Coupées')}
      <div class="pr pr-row">${ic('text')}<b>Texte</b>${seg('big', PREF.big ? '1' : '0', [['0', 'Normal'], ['1', 'Grand']])}</div>
      <div class="pr pr-col"><div class="pr-top">${ic('colors')}<b>Couleurs</b></div>${seg('theme', PREF.theme || 'auto', [['auto', 'Auto'], ['light', 'Clair'], ['dark', 'Sombre']])}</div>
    </div>
    <p class="pgl">Aide</p>
    <div class="pgrp">
      ${prow('msgs', 'msg', 'Écrire à Oscar')}
      ${prow('tuto-again', 'book', 'Revoir le tutoriel', '1 min')}
      ${prow('flame-test', 'flame', 'Tester les flammes')}
      ${INST.std ? '' : prow('install', 'phone', 'Installer l\'application')}
    </div>
    <div class="pgrp" style="margin-top:22px"><button class="pr out" data-act="logout">${ic('logout')}<b>Se déconnecter</b></button></div>
    <p class="tiny muted pfoot">TNR Famille · 0 IA : tout marche sans intelligence artificielle.<br>Tes données restent gardées si tu te déconnectes.</p>`;
}
// ---------- Créer ou modifier une de ses séances ----------
// Tout ce qu'on peut chercher : les exercices de la bibliothèque, puis les activités (vélo, marche, natation…).
const famAllEx = () => [...FAM_EX.map(r => EXF[r[0]]), ...FAM_LIB.filter(e => EXF[e.id] === e), ...FAM_ACT.filter(r => !r[6]).map(r => EXF[r[0]])];
const fold = x => String(x || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]+/g, ' ').trim();
function famSearchEx(q) {
  const W = fold(q).split(/\s+/).filter(Boolean); if (!W.length) return [];
  return famAllEx().map(e => {
    const n = fold(e.n), hay = n + ' ' + fold(e.g) + ' ' + fold(e.kw || '') + ' ' + fold(e.id);
    if (!W.every(w => hay.includes(w))) return null;
    return [e, (n.startsWith(W[0]) ? 0 : n.includes(W[0]) ? 1 : 2) + (e.act ? 0 : 0.5)];
  }).filter(Boolean).sort((a, b) => a[1] - b[1]).slice(0, 80).map(x => x[0]);
}
const exRow = (e, attr) => `<div class="li pkrow"><button class="pkadd" ${attr}="${e.id}"><span class="lt"><b>${esc(e.n)}</b><small>${e.act ? 'Activité · tu choisis la durée' : esc(e.g) + ' · ' + (e.place === 'salle' ? 'en salle' : e.place === 'maison' ? 'à la maison' : 'partout')}</small></span>${ic('plus')}</button>${e.act ? '' : `<button class="iconbtn sm" data-act="exinfo" data-ex="${e.id}" aria-label="Voir la fiche">${ic('info')}</button>`}</div>`;
function famItemNew(id) {
  const e = EXF[id];
  if (e.act) return {ex: id, role: 'acc', sets: 1, reps: [1800, 1800], rir: null, rest: 0, du: 'min'};
  const r = e.unit === 's' ? (e.pat === 'cardio' ? 60 : 30) : e.pat === 'power' ? 6 : 10;
  return {ex: id, role: 'acc', sets: 3, reps: [r, r], rir: e.unit === 's' || e.pat === 'cardio' || e.pat === 'mob' ? null : 2, rirAuto: !(e.unit === 's' || e.pat === 'cardio' || e.pat === 'mob'), rest: e.pat === 'power' ? 120 : e.pat === 'core' || e.pat === 'mob' ? 45 : 90};
}
const restTxt = r => r >= 60 ? (r % 60 ? Math.floor(r / 60) + NB + 'min' + NB + r % 60 : r / 60 + NB + 'min') : r + NB + 's';
// Une durée saisie : un nombre + secondes, minutes ou heures.
const DU = {s: [1, 's'], min: [60, 'min'], h: [3600, 'h']};
const durBest = sec => sec >= 3600 && sec % 900 === 0 ? 'h' : sec >= 60 ? 'min' : 's';
const durVal = (sec, du) => fnum(sec / DU[du][0], du === 'h' ? 2 : 1);
function durField(sec, du, attrs) {
  du = du || durBest(sec);
  return `<span class="durf"><input class="inp" inputmode="decimal" value="${durVal(sec, du)}" aria-label="Durée" ${attrs} data-dv><span class="sg du">${Object.keys(DU).map(k => `<button type="button" class="${k === du ? 'on' : ''}" ${attrs} data-du="${k}">${DU[k][1]}</button>`).join('')}</span></span>`;
}
const durSec = (v, du) => Math.round((Number(String(v).replace(',', '.')) || 0) * DU[du][0]);
ACT['my-new'] = () => famEditor({id: '', name: '', items: []});
ACT['my-edit'] = t => { const s = SRC.get('mysess', t.dataset.id); if (s) { closeSheets(); famEditor(JSON.parse(JSON.stringify({...s, id: t.dataset.id}))); } };
// Un nom tout seul si on n'en écrit pas : les parties travaillées (« Cuisses · pousser »).
const famAutoName = items => { const W = [...new Set(items.map(x => MUS[EXF[x.ex]?.pat]).filter(Boolean))].slice(0, 2); return W.length ? W.join(' · ').replace(/^./, c => c.toUpperCase()) : 'Ma séance'; };
function famEditor(ed) {
  let q = '', reg = 'bas';
  const items = () => ed.items.length ? `<div class="list myl">${ed.items.map((x, i) => { const e = EXF[x.ex], s = e.unit === 's'; return `<div class="li myit"><span class="badge ${e.act ? 'r' : 't'}">${i + 1}</span><span class="lt"><b>${esc(e.n)}</b>
      ${e.act ? `<span class="mysteps">${durField(x.reps[0], x.du, `data-i="${i}"`)}</span>` : `<span class="mysteps"><span class="stp"><button data-e="sets" data-i="${i}" data-d="-1" aria-label="Une série de moins">${ic('minus')}</button><i>${x.sets}${NB}séries</i><button data-e="sets" data-i="${i}" data-d="1" aria-label="Une série de plus">${ic('plus')}</button></span>
      <span class="stp"><button data-e="reps" data-i="${i}" data-d="-1" aria-label="Moins">${ic('minus')}</button><i>${s ? famDur(x.reps[0]) : x.reps[0] + NB + 'rép.'}</i><button data-e="reps" data-i="${i}" data-d="1" aria-label="Plus">${ic('plus')}</button></span>
      <span class="stp"><button data-e="rest" data-i="${i}" data-d="-1" aria-label="Moins de repos">${ic('minus')}</button><i>repos ${restTxt(x.rest)}</i><button data-e="rest" data-i="${i}" data-d="1" aria-label="Plus de repos">${ic('plus')}</button></span></span>`}</span>
      <span class="myside">${i ? `<button class="iconbtn" data-e="up" data-i="${i}" aria-label="Monter">${ic('chevU')}</button>` : ''}<button class="iconbtn" data-e="del" data-i="${i}" aria-label="Retirer">${ic('trash')}</button></span></div>`; }).join('')}</div>`
      : '<p class="muted small">Touche un exercice pour l\'ajouter. L\'échauffement est fait pour toi.</p>';
  const body = () => `<div class="field"><label for="myn">Nom de la séance</label><input class="inp" id="myn" maxlength="40" placeholder="Facultatif" value="${esc(ed.name)}"></div>
    <div id="myItems">${items()}</div>
    <p class="kick" style="margin-top:16px">Ajouter un exercice</p>
    ${exPickHtml(q, reg, 'data-pk')}`;
  const o = sheet({title: ed.id ? 'Modifier ma séance' : 'Créer une séance', body: body(),
    foot: `<button class="btn go" data-e="save">Enregistrer</button>${ed.id ? '<button class="btn ghost" data-e="rm">Supprimer la séance</button>' : ''}`});
  const reItems = () => { o.sh.querySelector('#myItems').innerHTML = items(); };
  requestAnimationFrame(() => { o.sh.querySelector('.sh-b').scrollTop = 0; });
  const resRe = () => { o.sh.querySelector('[data-exr]').innerHTML = exListHtml(exFind(q, reg), q, 'data-pk'); };
  const add = id => { ed.items.push(famItemNew(id)); if (q) { q = ''; o.sh.querySelector('[data-exq]').value = ''; o.sh.querySelector('[data-exg]').classList.remove('hide'); resRe(); } reItems(); buzz(10);
    const last = o.sh.querySelector('#myItems .myit:last-child'); last?.classList.add('new'); last?.scrollIntoView({behavior: RM.matches ? 'auto' : 'smooth', block: 'center'}); if (EXF[id].act) setTimeout(() => last?.querySelector('[data-dv]')?.select(), 350); };
  o.sh.addEventListener('input', e => {
    if (e.target.id === 'myn') ed.name = e.target.value;
    else if (e.target.matches('[data-exq]')) { q = e.target.value; o.sh.querySelector('[data-exg]').classList.toggle('hide', !!q.trim()); resRe(); }
    else if (e.target.matches('[data-dv]')) { const x = ed.items[Number(e.target.dataset.i)]; const v = durSec(e.target.value, x.du || durBest(x.reps[0])); if (v > 0) x.reps = [v, v]; }
  });
  o.sh.addEventListener('click', async e => {
    if (e.target.closest('[data-act]')) return;
    const pk = e.target.closest('[data-pk]'); if (pk) return add(pk.dataset.pk);
    const gg = e.target.closest('[data-g]'); if (gg) { reg = gg.dataset.g; $$('[data-exg] button', o.sh).forEach(c => c.classList.toggle('on', c === gg)); resRe(); buzz(4); return; }
    const du = e.target.closest('[data-du]');
    if (du) { const x = ed.items[Number(du.dataset.i)], inp = du.closest('.durf').querySelector('[data-dv]'); x.du = du.dataset.du; const v = durSec(inp.value, x.du); if (v > 0) x.reps = [v, v]; $$('button', du.parentNode).forEach(c => c.classList.toggle('on', c === du)); buzz(5); return; }
    const b = e.target.closest('[data-e]'); if (!b) return;
    const i = Number(b.dataset.i), d = Number(b.dataset.d), x = ed.items[i];
    if (b.dataset.e === 'sets') x.sets = clamp(x.sets + d, 1, 8);
    else if (b.dataset.e === 'reps') { const s = EXF[x.ex].unit === 's', st = s ? (x.reps[0] >= 300 ? 60 : x.reps[0] >= 60 ? 15 : 5) : 1, v = clamp(x.reps[0] + d * st, s ? 5 : 1, s ? 3600 : 50); x.reps = [v, v]; }
    else if (b.dataset.e === 'rest') { const L = [0, 15, 30, 45, 60, 75, 90, 120, 150, 180, 240]; x.rest = L[clamp(L.indexOf(x.rest) + d, 0, L.length - 1)] ?? 90; }
    else if (b.dataset.e === 'up') ed.items.splice(i - 1, 0, ed.items.splice(i, 1)[0]);
    else if (b.dataset.e === 'del') { const row = b.closest('.myit'); row.classList.add('out'); buzz(8); await new Promise(r => setTimeout(r, RM.matches ? 0 : 260)); ed.items.splice(i, 1); reItems(); return; }
    else if (b.dataset.e === 'save') {
      if (!ed.items.length) return toast('Ajoute au moins un exercice.');
      const name = ed.name.trim() || famAutoName(ed.items);
      if (ed.items.some(x => EXF[x.ex].act && !(x.reps[0] > 0))) return toast('Écris une durée.');
      ed.items.forEach((x, k) => { x.role = k < 2 ? 'main' : 'acc'; });
      const id = ed.id || 'm' + Date.now().toString(36);
      FS.put('mysess', id, {name, sub: 'Ma séance', mine: true, by: 'me', at: ed.at || Date.now(), items: ed.items});
      if (ed.day && !ed.id) famPlace(id, ed.day);
      o.close(); buzz(15); toast(ed.id ? 'Séance modifiée.' : ed.day ? `Séance créée et prévue ${ed.day === today() ? 'aujourd\'hui' : dlong(ed.day)}.` : 'Séance créée : elle est dans ton programme. Fais-la glisser sur un jour.'); renderTab(false); return;
    }
    else if (b.dataset.e === 'rm') {
      if (!await ask('Supprimer cette séance ?', 'Tes séances déjà faites restent dans ton historique.', 'Supprimer', 'Garder', true)) return;
      FS.del('mysess', ed.id); o.close(); toast('Séance supprimée.'); renderTab(false); return;
    }
    else return;
    buzz(5); reItems();
  });
}
// ---------- Le prénom ----------
ACT['name-edit'] = () => {
  const o = sheet({title: 'Ton prénom', body: `<div class="field"><label for="fn">Comment tu t'appelles ?</label><input class="inp" id="fn" maxlength="30" autocomplete="given-name" value="${esc(famFirst())}"></div>`, foot: '<button class="btn" data-ok>Enregistrer</button>'});
  const ok = () => { if (famNameSave(o.sh.querySelector('#fn').value)) { o.close(); setRefresh(); } };
  o.sh.querySelector('[data-ok]').onclick = ok; o.sh.querySelector('#fn').onkeydown = e => { if (e.key === 'Enter') ok(); };
};
ACT['name-save'] = t => famNameSave(t.closest('.card').querySelector('input').value);
ACT['name-pop'] = t => { if (!famNameSave(t.closest('.sh').querySelector('input').value)) setTimeout(() => ACT['name-edit'](), 450); };
function famNameSave(v) {
  v = String(v || '').trim().replace(/\s+/g, ' ').slice(0, 30);
  if (!v) { toast('Écris ton prénom.'); return false; }
  if (FAM_ROLE.test(v.split(' ')[0])) { toast('Ton vrai prénom, pour que l\'appli te parle à toi.'); return false; }
  FS.put('profile', 'main', {...prof(), name: v}); const a = FamAcc.cur(); if (a) FamAcc.upsert({...a, name: v});
  buzz(15); toast(`Enchanté, ${v} !`); renderTab(false); return true;
}
ACT.settings = () => { if (UI.setSheet && !UI.setSheet.closed) return; UI.setSheet = fullPage({title: 'Profil', cls: 'prof', body: setBody(), onClose: () => { UI.setSheet = null; }}); };
const setRefresh = () => { const b = UI.setSheet?.sh.querySelector('.sh-b'); if (b && !UI.setSheet.closed) b.innerHTML = setBody(); };
ACT.big = t => { PREF.big = t.dataset.v === '1'; savePref(); setRefresh(); };
ACT.theme = t => { PREF.theme = t.dataset.v; savePref(); setRefresh(); };
ACT.redo = async () => { if (!await ask('Modifier tes réponses ?', progOf()?.by === 'coach' ? 'Tes réponses sont mises à jour. Le programme préparé par Oscar reste en place : il le changera si besoin.' : 'Ton programme sera refait avec tes nouvelles réponses. Tes séances faites et tes records restent.', 'Modifier', 'Annuler')) return; closeSheets(); show('quiz', {edit: true}); };
// ---------- Les 2 notifications du jour ----------
// Le téléphone écrit ses messages des 7 prochains jours (famNotifs : des règles, pas d'IA) dans le document « push » ;
// le serveur (fonction fam-notify) les envoie aux heures choisies. Rien n'est envoyé si la personne coupe.
const famPush = () => ({on: false, ts: {s: '17:30', r: '11:30'}, ...(FS.get('push', 'main') || {})});
const pushOk = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
const pushKey = s => { const p = '='.repeat((4 - s.length % 4) % 4), b = atob((s + p).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(b, c => c.charCodeAt(0)); };
async function famPushOn() {
  if (!pushOk()) throw new Error('Ce téléphone ne reçoit pas les notifications depuis le navigateur. Installe l\'application d\'abord.');
  if (await Notification.requestPermission() !== 'granted') throw new Error('Les notifications sont bloquées. Autorise-les dans les réglages du téléphone.');
  const reg = await navigator.serviceWorker.ready;
  let sub = await reg.pushManager.getSubscription();
  if (!sub) {
    const r = await fetch(FAM_SB.url + '/functions/v1/fam-notify', {method: 'POST', headers: {'Content-Type': 'application/json', apikey: FAM_SB.key}, body: '{"key":true}'});
    const {key} = await r.json(); if (!key) throw new Error('Le serveur ne répond pas. Réessaie plus tard.');
    sub = await reg.pushManager.subscribe({userVisibleOnly: true, applicationServerKey: pushKey(key)});
  }
  const j = sub.toJSON(); FS.put('push', 'main', {...famPush(), on: true, sub: {endpoint: j.endpoint, keys: j.keys}}); famPushSync(true);
}
// Les messages des 7 prochains jours, recalculés quand la semaine change (séance faite, repas cochés…).
function famPushSync(force) {
  const P = famPush(); if (!P.on) return;
  const t = today(), msgs = {}; for (let i = 0; i < 7; i++) { const k = dadd(t, i); try { const N = famNotifs(k); msgs[k] = {seance: N.seance, repas: N.repas}; } catch (e) {} }
  if (!force && JSON.stringify(msgs) === JSON.stringify(P.msgs)) return;
  FS.put('push', 'main', {...P, msgs});
}
ACT.notif = () => {
  const H = {s: ['07:30', '12:00', '17:30', '19:30'], r: ['07:30', '11:30', '18:30']};
  const body = () => { const P = famPush(), N = famNotifs(), card = n => `<div class="nprev"><img src="fam-192.png" alt=""><div><b>${esc(n.title)}</b><p>${esc(n.body)}</p></div></div>`;
    return `<p class="small muted">2 messages par jour : un pour tes séances, un pour tes repas. Ils changent chaque jour, selon ta semaine.</p>
      <div class="sg" style="margin-top:12px"><button class="${P.on ? 'on' : ''}" data-on="1">Activées</button><button class="${P.on ? '' : 'on'}" data-on="0">Coupées</button></div>
      ${P.on ? `<p class="kick" style="margin:16px 0 6px">Séances, à</p><div class="gymch">${H.s.map(h => `<button class="${P.ts.s === h ? 'on' : ''}" data-h="s" data-v="${h}">${h.replace(':', ' h ')}</button>`).join('')}</div>
      <p class="kick" style="margin:14px 0 6px">Repas, à</p><div class="gymch">${H.r.map(h => `<button class="${P.ts.r === h ? 'on' : ''}" data-h="r" data-v="${h}">${h.replace(':', ' h ')}</button>`).join('')}</div>` : ''}
      <p class="kick" style="margin:16px 0 6px">Aujourd'hui, tu recevrais</p>${card(N.seance)}${card(N.repas)}
      ${P.on ? '<button class="btn soft wide" data-test style="width:100%;margin-top:6px">Recevoir un essai maintenant</button>' : ''}`; };
  const o = sheet({title: 'Mes notifications', body: body()}), re = () => { o.sh.querySelector('.sh-b').innerHTML = body(); };
  o.sh.addEventListener('click', async e => {
    const b = e.target.closest('[data-on],[data-h],[data-test]'); if (!b) return; buzz(5);
    if (b.dataset.on === '1') { try { await famPushOn(); toast('Notifications activées'); } catch (x) { toast(x.message); } return re(); }
    if (b.dataset.on === '0') { FS.put('push', 'main', {...famPush(), on: false}); toast('Notifications coupées'); return re(); }
    if (b.dataset.h) { const P = famPush(); FS.put('push', 'main', {...P, ts: {...P.ts, [b.dataset.h]: b.dataset.v}}); return re(); }
    if (b.hasAttribute('data-test')) { try { const reg = await navigator.serviceWorker.ready, N = famNotifs(); await reg.showNotification(N.seance.title, {body: N.seance.body, icon: 'fam-192.png', badge: 'fam-192.png', tag: 'fam-test'}); } catch (x) { toast('Essai impossible sur cet appareil.'); } }
  });
};
// Je ne mange pas : allergies, intolérances, ou ce que je n'aime pas. Les plats proposés n'en contiennent jamais.
const avoidTxt = p => { const n = (p.avoid || []).length + (p.avoidAdd || []).length; return n ? plural(n, 'chose', 'choses') : 'Rien'; };
ACT.avoid = () => {
  const p0 = prof(); let on = new Set(p0.avoid || []), add = [...(p0.avoidAdd || [])];
  const body = () => `<p class="small muted" style="margin-top:-4px">Une allergie, une intolérance, ou tu n'aimes pas ? Touche ce que tu ne manges pas : l'appli ne te le proposera plus dans les repas.</p>
    <div class="gymch avch" style="margin-top:12px">${FAM_AVOID.map(([id, n]) => `<button class="${on.has(id) ? 'on' : ''}" data-av="${id}">${esc(n)}</button>`).join('')}</div>
    <p class="kick" style="margin:16px 0 6px">Autre chose</p><div class="gymch">${add.map((n, i) => `<button class="on add" data-rm="${i}">${esc(n)} ${ic('close')}</button>`).join('') || '<span class="tiny muted">Rien pour l\'instant.</span>'}</div>
    <div class="gymadd"><input id="avNew" placeholder="Ex. : coriandre, poivron" maxlength="40" enterkeyhint="done"><button class="btn sm soft" data-addw>${ic('plus')} Ajouter</button></div>`;
  const o = sheet({title: 'Je ne mange pas', cls: 'tall', body: body(), foot: '<button class="btn" data-save>Enregistrer</button>'});
  const re = () => { o.sh.querySelector('.sh-b').innerHTML = body(); };
  const addW = () => { const i = o.sh.querySelector('#avNew'), v = i.value.trim(); if (v && !add.includes(v)) { add.push(v); re(); o.sh.querySelector('#avNew')?.focus(); } };
  o.sh.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'avNew') { e.preventDefault(); addW(); } });
  o.sh.addEventListener('click', e => {
    const b = e.target.closest('[data-av],[data-rm],[data-addw],[data-save]'); if (!b) return; buzz(5);
    if (b.dataset.av) { const id = b.dataset.av; on.has(id) ? on.delete(id) : on.add(id); b.classList.toggle('on'); return; }
    if (b.dataset.rm) { add = add.filter((_, i) => i !== Number(b.dataset.rm)); return re(); }
    if (b.hasAttribute('data-addw')) return addW();
    if (b.hasAttribute('data-save')) { FS.put('profile', 'main', {...prof(), avoid: [...on], avoidAdd: add}); o.close(); toast(on.size + add.length ? 'Noté : ces aliments ne seront plus proposés.' : 'Noté : tu manges de tout.'); if (UI.tab === 'acct') setRefresh?.(); }
  });
};
// Ma salle de sport : où je m'entraîne, et les machines qu'il y a. Les séances créées ensuite n'utilisent que celles-là.
ACT.gym = () => {
  const p0 = prof(); let place = p0.place === 'maison' ? 'maison' : 'salle', g = {id: 'onefit', off: [], add: [], ...(p0.gym || {})};
  const body = () => `<div class="sg gymseg"><button class="${place === 'salle' ? 'on' : ''}" data-g="salle">${esc(FAM_GYMS[0].n)}</button><button class="${place === 'maison' ? 'on' : ''}" data-g="maison">À la maison</button></div>
    ${place === 'maison' ? `<p class="small muted" style="margin-top:12px">Pas de matériel : des murs, une chaise, une table, un tapis, et toi. Tes séances n'utilisent que ça.</p>` : `<p class="small muted" style="margin:12px 0 4px">Touche une machine pour l'enlever (cassée, absente…). Tes séances n'utilisent que les machines allumées.</p>
    ${FAM_GYM_CAT.map(([c, n]) => `<p class="kick" style="margin:14px 0 6px">${esc(n)}</p><div class="gymch">${FAM_MACH.filter(m => m[2] === c).map(m => `<button class="${(g.off || []).includes(m[0]) ? '' : 'on'}" data-m="${m[0]}">${esc(m[1])}</button>`).join('')}</div>`).join('')}
    <p class="kick" style="margin:14px 0 6px">Mes machines en plus</p><div class="gymch">${(g.add || []).map((n, i) => `<button class="on add" data-rm="${i}">${esc(n)} ${ic('close')}</button>`).join('') || '<span class="tiny muted">Aucune pour l\'instant.</span>'}</div>
    <div class="gymadd"><input id="gymNew" placeholder="Ajouter une machine" maxlength="60" enterkeyhint="done"><button class="btn sm soft" data-addm>${ic('plus')} Ajouter</button></div>`}`;
  const o = sheet({title: 'Ma salle de sport', cls: 'tall', body: body(), foot: '<button class="btn" data-save>Enregistrer</button>'});
  const re = () => { o.sh.querySelector('.sh-b').innerHTML = body(); };
  o.sh.addEventListener('click', e => {
    const b = e.target.closest('[data-g],[data-m],[data-rm],[data-addm],[data-save]'); if (!b) return; buzz(5);
    if (b.dataset.g) { place = b.dataset.g; return re(); }
    if (b.dataset.m) { const id = b.dataset.m, off = new Set(g.off || []); off.has(id) ? off.delete(id) : off.add(id); g = {...g, off: [...off]}; b.classList.toggle('on'); return; }
    if (b.dataset.rm) { g = {...g, add: g.add.filter((_, i) => i !== Number(b.dataset.rm))}; return re(); }
    if (b.hasAttribute('data-addm')) { const v = o.sh.querySelector('#gymNew').value.trim(); if (v) { g = {...g, add: [...(g.add || []), v]}; re(); } return; }
    if (b.hasAttribute('data-save')) { const p = prof(); FS.put('profile', 'main', {...p, place, gym: g, ...(place === 'maison' ? {equip: []} : {})}); o.close(); toast(place === 'maison' ? 'À la maison : tes prochaines séances sans matériel.' : 'Ta salle est enregistrée.'); if (UI.tab === 'acct') renderTab(false); }
  });
};
ACT['tuto-again'] = () => { closeSheets(); UI.tab = 'today'; UI.force = today(); renderTab(true); setTimeout(() => tutoStart(true), 450); };
ACT.logout = async () => {
  if (!await ask('Se déconnecter ?', 'Tes données restent gardées. Tu pourras te reconnecter avec ton e-mail et ton mot de passe.', 'Se déconnecter', 'Annuler')) return;
  await FamSync.run(); if (BK && !FamAcc.cur()?.local) await BK.signOut();
  FamAcc.setCur(null); FS.close(); UI.tab = 'today'; show('welcome');
};
ACT.link = () => {
  const o = sheet({title: 'Relier à Oscar', body: `<p class="muted">Écris ton mot de passe : ton compte et toutes tes séances partent chez Oscar.</p><div class="field">${pwField('lkp', 'current-password')}</div><p class="err" id="lkErr"></p>`, foot: '<button class="btn" data-ok>Relier</button>'});
  o.sh.querySelector('[data-ok]').onclick = async e => {
    const b = e.currentTarget; b.classList.add('busy');
    try { await famLink($('#lkp', o.sh).value); closeSheets(); toast('C\'est relié : Oscar voit tes séances.'); renderTab(false); }
    catch (x) { $('#lkErr', o.sh).textContent = ERR[famErr(x).code] || ERR.other; b.classList.remove('busy'); }
  };
};

// ---------- Démarrage : l'ouverture TNR, puis le bon écran ----------
async function boot() {
  applyPrefs();
  matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', () => setBar());
  const sp = $('#splash'), t0 = performance.now();
  const ready = (async () => {
    await famBackend();
    const a = FamAcc.cur();
    if (a) {
      FS.open(a.uid);
      if (!a.local && BK) { const s = await BK.session().catch(() => null); if ((s && s.uid !== a.uid) || (!s && BK.on)) UI.relog = a.email; }
    }
  })().catch(e => console.warn(e));
  sp?.addEventListener('click', () => sp.dataset.skip = '1', {once: true});
  await ready;
  const wait = RM.matches || sp?.dataset.skip ? 0 : Math.max(0, 1250 - (performance.now() - t0));
  await new Promise(r => setTimeout(r, wait));
  route();
  if (sp) { sp.classList.add('out'); setTimeout(() => sp.remove(), 650); }
  FamSync.soon(400);
  addEventListener('online', () => FamSync.soon(100));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { FamSync.soon(200); if (UI.screen === 'main' && !UI.live) renderTab(false); } });
  setInterval(() => { if (!document.hidden) FamSync.soon(0); }, 90000);
}
document.addEventListener('DOMContentLoaded', boot);

// Le bas des pages : on ne peut pas descendre plus loin. Si on tire encore, la page résiste un peu puis revient (pas d'arrêt sec).
(() => {
  let y0 = null;
  const atEnd = () => innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  addEventListener('touchstart', e => { y0 = !document.documentElement.classList.contains('home') && !document.querySelector('.sh.on') && atEnd() ? e.touches[0].clientY : null; }, {passive: true});
  addEventListener('touchmove', e => {
    if (y0 == null) return; const p = $('#page'); if (!p) return;
    const dy = y0 - e.touches[0].clientY; if (dy <= 0) { p.style.transform = ''; return; }
    p.style.transition = 'none'; p.style.transform = `translateY(${-Math.min(60, dy * 0.28)}px)`;
  }, {passive: true});
  addEventListener('touchend', () => { if (y0 == null) return; y0 = null; const p = $('#page'); if (!p) return; p.style.transition = RM.matches ? 'none' : 'transform .5s cubic-bezier(.2,.9,.25,1.15)'; p.style.transform = ''; });
})();
