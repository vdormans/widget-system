/**
 * timezones.js
 * Lugares que entiende el Reloj Digital y utilidades para resolver su zona horaria.
 *
 *  - TIMEZONES: países/ciudades del desplegable del configurador.
 *  - EXTRA_PLACES: lugares que NO están en el desplegable pero se pueden escribir en el
 *    campo "Otro lugar" (estados de EE. UU. y ciudades adicionales). Para agregar más, sumar una línea.
 *  - Cualquier zona IANA (ej. America/Chicago) también se acepta escrita a mano.
 *
 * El cambio de horario de verano lo resuelve el navegador (Intl) solo.
 */

export const AUTO_LABEL = 'Automática (hora de mi dispositivo)';

export const TIMEZONES = [
  { country: 'Alemania', city: 'Berlín', tz: 'Europe/Berlin' },
  { country: 'Arabia Saudita', city: 'Riad', tz: 'Asia/Riyadh' },
  { country: 'Argentina', city: 'Buenos Aires', tz: 'America/Argentina/Buenos_Aires' },
  { country: 'Australia', city: 'Sídney', tz: 'Australia/Sydney' },
  { country: 'Bolivia', city: 'La Paz', tz: 'America/La_Paz' },
  { country: 'Brasil', city: 'São Paulo', tz: 'America/Sao_Paulo' },
  { country: 'Canadá', city: 'Toronto', tz: 'America/Toronto' },
  { country: 'Chile', city: 'Santiago', tz: 'America/Santiago' },
  { country: 'China', city: 'Shanghái', tz: 'Asia/Shanghai' },
  { country: 'Colombia', city: 'Bogotá', tz: 'America/Bogota' },
  { country: 'Corea del Sur', city: 'Seúl', tz: 'Asia/Seoul' },
  { country: 'Costa Rica', city: 'San José', tz: 'America/Costa_Rica' },
  { country: 'Cuba', city: 'La Habana', tz: 'America/Havana' },
  { country: 'Ecuador', city: 'Quito', tz: 'America/Guayaquil' },
  { country: 'Egipto', city: 'El Cairo', tz: 'Africa/Cairo' },
  { country: 'El Salvador', city: 'San Salvador', tz: 'America/El_Salvador' },
  { country: 'Emiratos Árabes Unidos', city: 'Dubái', tz: 'Asia/Dubai' },
  { country: 'España', city: 'Madrid', tz: 'Europe/Madrid' },
  { country: 'Estados Unidos', city: 'Chicago', tz: 'America/Chicago' },
  { country: 'Estados Unidos', city: 'Denver', tz: 'America/Denver' },
  { country: 'Estados Unidos', city: 'Los Ángeles', tz: 'America/Los_Angeles' },
  { country: 'Estados Unidos', city: 'Nueva York', tz: 'America/New_York' },
  { country: 'Filipinas', city: 'Manila', tz: 'Asia/Manila' },
  { country: 'Francia', city: 'París', tz: 'Europe/Paris' },
  { country: 'Guatemala', city: 'Ciudad de Guatemala', tz: 'America/Guatemala' },
  { country: 'Honduras', city: 'Tegucigalpa', tz: 'America/Tegucigalpa' },
  { country: 'India', city: 'Nueva Delhi', tz: 'Asia/Kolkata' },
  { country: 'Indonesia', city: 'Yakarta', tz: 'Asia/Jakarta' },
  { country: 'Irlanda', city: 'Dublín', tz: 'Europe/Dublin' },
  { country: 'Israel', city: 'Jerusalén', tz: 'Asia/Jerusalem' },
  { country: 'Italia', city: 'Roma', tz: 'Europe/Rome' },
  { country: 'Japón', city: 'Tokio', tz: 'Asia/Tokyo' },
  { country: 'Marruecos', city: 'Casablanca', tz: 'Africa/Casablanca' },
  { country: 'México', city: 'Ciudad de México', tz: 'America/Mexico_City' },
  { country: 'México', city: 'Tijuana', tz: 'America/Tijuana' },
  { country: 'Nicaragua', city: 'Managua', tz: 'America/Managua' },
  { country: 'Nigeria', city: 'Lagos', tz: 'Africa/Lagos' },
  { country: 'Nueva Zelanda', city: 'Auckland', tz: 'Pacific/Auckland' },
  { country: 'Países Bajos', city: 'Ámsterdam', tz: 'Europe/Amsterdam' },
  { country: 'Panamá', city: 'Ciudad de Panamá', tz: 'America/Panama' },
  { country: 'Paraguay', city: 'Asunción', tz: 'America/Asuncion' },
  { country: 'Perú', city: 'Lima', tz: 'America/Lima' },
  { country: 'Polonia', city: 'Varsovia', tz: 'Europe/Warsaw' },
  { country: 'Portugal', city: 'Lisboa', tz: 'Europe/Lisbon' },
  { country: 'Puerto Rico', city: 'San Juan', tz: 'America/Puerto_Rico' },
  { country: 'Reino Unido', city: 'Londres', tz: 'Europe/London' },
  { country: 'República Dominicana', city: 'Santo Domingo', tz: 'America/Santo_Domingo' },
  { country: 'Rusia', city: 'Moscú', tz: 'Europe/Moscow' },
  { country: 'Sudáfrica', city: 'Johannesburgo', tz: 'Africa/Johannesburg' },
  { country: 'Suecia', city: 'Estocolmo', tz: 'Europe/Stockholm' },
  { country: 'Suiza', city: 'Zúrich', tz: 'Europe/Zurich' },
  { country: 'Tailandia', city: 'Bangkok', tz: 'Asia/Bangkok' },
  { country: 'Turquía', city: 'Estambul', tz: 'Europe/Istanbul' },
  { country: 'Uruguay', city: 'Montevideo', tz: 'America/Montevideo' },
  { country: 'Venezuela', city: 'Caracas', tz: 'America/Caracas' }
].map(t => ({ ...t, label: `${t.country} (${t.city})` }));

export const TIMEZONE_LABELS = [AUTO_LABEL, ...TIMEZONES.map(t => t.label)];

// Estados de EE. UU. (en los que se parten en dos zonas se usa la zona de la mayoría de su población)
export const EXTRA_PLACES = [
  { name: 'Alabama', tz: 'America/Chicago' },
  { name: 'Alaska', tz: 'America/Anchorage' },
  { name: 'Arizona', tz: 'America/Phoenix' },
  { name: 'Arkansas', tz: 'America/Chicago' },
  { name: 'California', tz: 'America/Los_Angeles' },
  { name: 'Carolina del Norte', tz: 'America/New_York' },
  { name: 'Carolina del Sur', tz: 'America/New_York' },
  { name: 'Colorado', tz: 'America/Denver' },
  { name: 'Connecticut', tz: 'America/New_York' },
  { name: 'Dakota del Norte', tz: 'America/Chicago' },
  { name: 'Dakota del Sur', tz: 'America/Chicago' },
  { name: 'Delaware', tz: 'America/New_York' },
  { name: 'Washington D. C.', tz: 'America/New_York' },
  { name: 'Florida', tz: 'America/New_York' },
  { name: 'Georgia', tz: 'America/New_York' },
  { name: 'Hawái', tz: 'Pacific/Honolulu' },
  { name: 'Idaho', tz: 'America/Boise' },
  { name: 'Illinois', tz: 'America/Chicago' },
  { name: 'Indiana', tz: 'America/Indiana/Indianapolis' },
  { name: 'Iowa', tz: 'America/Chicago' },
  { name: 'Kansas', tz: 'America/Chicago' },
  { name: 'Kentucky', tz: 'America/New_York' },
  { name: 'Luisiana', tz: 'America/Chicago' },
  { name: 'Maine', tz: 'America/New_York' },
  { name: 'Maryland', tz: 'America/New_York' },
  { name: 'Massachusetts', tz: 'America/New_York' },
  { name: 'Míchigan', tz: 'America/Detroit' },
  { name: 'Minnesota', tz: 'America/Chicago' },
  { name: 'Misisipi', tz: 'America/Chicago' },
  { name: 'Misuri', tz: 'America/Chicago' },
  { name: 'Montana', tz: 'America/Denver' },
  { name: 'Nebraska', tz: 'America/Chicago' },
  { name: 'Nevada', tz: 'America/Los_Angeles' },
  { name: 'Nueva Jersey', tz: 'America/New_York' },
  { name: 'Nueva York (estado)', tz: 'America/New_York' },
  { name: 'Nuevo Hampshire', tz: 'America/New_York' },
  { name: 'Nuevo México', tz: 'America/Denver' },
  { name: 'Ohio', tz: 'America/New_York' },
  { name: 'Oklahoma', tz: 'America/Chicago' },
  { name: 'Oregón', tz: 'America/Los_Angeles' },
  { name: 'Pensilvania', tz: 'America/New_York' },
  { name: 'Rhode Island', tz: 'America/New_York' },
  { name: 'Tennessee', tz: 'America/Chicago' },
  { name: 'Texas', tz: 'America/Chicago' },
  { name: 'Utah', tz: 'America/Denver' },
  { name: 'Vermont', tz: 'America/New_York' },
  { name: 'Virginia', tz: 'America/New_York' },
  { name: 'Virginia Occidental', tz: 'America/New_York' },
  { name: 'Washington (estado)', tz: 'America/Los_Angeles' },
  { name: 'Wisconsin', tz: 'America/Chicago' },
  { name: 'Wyoming', tz: 'America/Denver' }
].map(p => ({ ...p, country: 'Estados Unidos' }));

// Ciudades que no están en el desplegable
export const EXTRA_CITIES = [
  ...['Arica', 'Iquique', 'Antofagasta', 'La Serena', 'Valparaíso', 'Concepción', 'Temuco', 'Puerto Montt']
    .map(city => ({ city, country: 'Chile', tz: 'America/Santiago' })),
  { city: 'Punta Arenas', country: 'Chile', tz: 'America/Punta_Arenas' },
  ...['Cochabamba', 'Santa Cruz de la Sierra', 'Oruro', 'Potosí', 'Sucre', 'Tarija', 'Trinidad', 'Cobija']
    .map(city => ({ city, country: 'Bolivia', tz: 'America/La_Paz' }))
];

const normalize = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();

export function isValidTimezone(tz) {
  try {
    new Intl.DateTimeFormat('es', { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

// "America/Argentina/Buenos_Aires" → "Buenos Aires"
export function cityFromIana(tz) {
  return tz
    .split('/')
    .pop()
    .replace(/_/g, ' ')
    .replace(/\b\w/g, ch => ch.toUpperCase());
}

// Entrada del desplegable según su etiqueta (undefined si es "Automática")
export function findTimezone(label) {
  return TIMEZONES.find(t => t.label === label);
}

// "GMT-3", "UTC+5:30", "gmt -04:00" → minutos respecto a UTC (null si no es un GMT válido)
export function parseGmt(text) {
  const m = (text || '').trim().replace(/\u2212/g, '-')
    .match(/^(?:gmt|utc)\s*(?:([+-])\s*(\d{1,2})(?::?(00|30|45))?)?$/i);
  if (!m) return null;
  const total = (m[1] === '-' ? -1 : 1) * (Number(m[2] || 0) * 60 + Number(m[3] || 0));
  return total >= -720 && total <= 840 ? total : null;
}

export function formatGmt(minutes) {
  if (!minutes) return 'GMT';
  const abs = Math.abs(minutes);
  const rest = abs % 60 ? `:${String(abs % 60).padStart(2, '0')}` : '';
  return `GMT${minutes < 0 ? '-' : '+'}${Math.floor(abs / 60)}${rest}`;
}

// Minutos respecto a UTC de una zona en una fecha dada (incluye horario de verano)
function offsetAt(tz, date) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
    timeZone: tz, year: 'numeric', month: 'numeric', day: 'numeric',
    hour: 'numeric', minute: 'numeric', hourCycle: 'h23'
  }).formatToParts(date).map(x => [x.type, Number(x.value)]));
  const local = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute);
  // Se descartan los segundos de la fecha real: "local" no los tiene
  return Math.round((local - Math.floor(date.getTime() / 60000) * 60000) / 60000);
}

// Ciudades conocidas que HOY están en ese GMT, agrupadas por país.
// changes = true si esa ciudad usa otro GMT en alguna época del año.
export function citiesAtOffset(minutes, now = new Date()) {
  const year = now.getUTCFullYear();
  const samples = [new Date(Date.UTC(year, 0, 15)), new Date(Date.UTC(year, 6, 15))];
  const groups = new Map();
  [...TIMEZONES, ...EXTRA_CITIES].forEach(({ city, country, tz }) => {
    if (!isValidTimezone(tz) || offsetAt(tz, now) !== minutes) return;
    const changes = samples.some(date => offsetAt(tz, date) !== minutes);
    if (!groups.has(country)) groups.set(country, []);
    groups.get(country).push({ city, changes });
  });
  return [...groups].sort(([a], [b]) => a.localeCompare(b, 'es'));
}

// Interpreta lo escrito en "Otro lugar": GMT, ciudad (con o sin país), estado de EE. UU. o zona IANA.
// Devuelve { tz, city, country } (y offset en minutos si es un GMT) o null si no lo reconoce.
export function resolvePlace(text) {
  const raw = (text || '').trim();
  if (!raw) return null;
  const offset = parseGmt(raw);
  if (offset !== null) {
    const name = formatGmt(offset);
    return { tz: 'UTC', offset, city: name, country: name };
  }
  const n = normalize(raw);

  const city = [...TIMEZONES, ...EXTRA_CITIES].find(t =>
    [t.city, `${t.city}, ${t.country}`, `${t.city} ${t.country}`].some(v => normalize(v) === n));
  if (city) return { tz: city.tz, city: city.city, country: city.country };

  const extra = EXTRA_PLACES.find(p => normalize(p.name) === n);
  if (extra) return { tz: extra.tz, city: extra.name, country: extra.country };

  if (isValidTimezone(raw)) {
    const c = cityFromIana(raw);
    return { tz: raw, city: c, country: c };
  }
  return null;
}

// Sugerencias para el autocompletado del campo "Otro lugar"
export function getPlaceSuggestions() {
  const names = EXTRA_PLACES.map(p => p.name);
  let iana = [];
  try {
    iana = Intl.supportedValuesOf('timeZone');
  } catch {
    /* navegador antiguo: solo se sugieren los nombres */
  }
  const cities = EXTRA_CITIES.map(c => `${c.city}, ${c.country}`);
  const gmt = Array.from({ length: 27 }, (_, i) => formatGmt((i - 12) * 60));
  return [...cities, ...names, ...gmt, ...iana];
}
