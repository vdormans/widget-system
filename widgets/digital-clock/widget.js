import schema from './schema.js';
import { readParams } from '../../shared/config-engine.js';
import { findTimezone, resolvePlace, isValidTimezone } from './timezones.js';

const config = readParams(schema);

const root = document.documentElement.style;
root.setProperty('--bg', config.transparentBg ? 'transparent' : config.bg);
root.setProperty('--text', config.text);
root.setProperty('--radius', `${config.borderRadius}px`);
root.setProperty('--right-bg', config.rightBg);
root.setProperty('--right-text', config.rightText);

// Lugar elegido: "Otro lugar" (si se reconoce) tiene prioridad sobre el desplegable.
// place = { tz, city, country, offset? } o null si se usa la hora del dispositivo.
const customPlace = resolvePlace(config.customPlace);
const listPlace = findTimezone(config.timezone);
const place = customPlace || (listPlace ? { tz: listPlace.tz, city: listPlace.city, country: listPlace.country } : null);

// Zona horaria (undefined = hora del dispositivo). Si el navegador no la reconoce, se usa la local.
let timeZone = place ? place.tz : undefined;
if (timeZone && !isValidTimezone(timeZone)) timeZone = undefined;

// Con un GMT fijo se formatea en UTC y se desplaza la hora esa cantidad de minutos.
const shiftMs = (place?.offset ?? 0) * 60000;

// Etiquetas inferiores (opcionales: si están vacías no se muestran).
// Izquierda: lo escrito a mano; si está vacío, el nombre del lugar según "Etiqueta izquierda automática".
let leftText = (config.leftLabel || '').trim();
if (!leftText && place) {
  if (config.leftLabelMode === 'Ciudad') leftText = place.city;
  else if (config.leftLabelMode === 'País') leftText = place.country;
}
const rightText = (config.rightLabel || '').trim();
document.getElementById('left-label').textContent = leftText;
document.getElementById('right-label').textContent = rightText;
const noLabels = !leftText && !rightText;
document.getElementById('footer').classList.toggle('is-empty', noLabels);
document.getElementById('inner').classList.toggle('no-footer', noLabels);

const timeFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone, hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23'
});
const dateFormatter = new Intl.DateTimeFormat('es', {
  timeZone, weekday: 'long', day: 'numeric', month: 'long'
});

const el = id => document.getElementById(id);
const setPair = (a, b, value) => {
  el(a).textContent = value[0];
  el(b).textContent = value[1];
};

function part(parts, type) {
  return parts.find(p => p.type === type)?.value ?? '';
}

function tick() {
  const now = new Date(Date.now() + shiftMs);
  const t = timeFormatter.formatToParts(now);
  let hours = Number(part(t, 'hour'));
  const minutes = part(t, 'minute').padStart(2, '0');
  const seconds = part(t, 'second').padStart(2, '0');

  let ampm = '';
  if (config.format === '12h') {
    ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
  }
  const hh = String(hours).padStart(2, '0');

  setPair('h1', 'h2', hh);
  setPair('m1', 'm2', minutes);
  setPair('s1', 's2', seconds);
  el('ampm').textContent = ampm;

  // Fecha en español: "Martes 17" o "Martes 17 de marzo"
  const d = dateFormatter.formatToParts(now);
  const weekday = part(d, 'weekday');
  const day = part(d, 'day');
  const month = part(d, 'month');
  const weekdayCap = weekday.charAt(0).toUpperCase() + weekday.slice(1);
  el('date').textContent = config.dateFormat === 'Día, número y mes'
    ? `${weekdayCap} ${day} de ${month}`
    : `${weekdayCap} ${day}`;

  // Próxima actualización justo en el siguiente segundo (evita que el reloj se desfase)
  setTimeout(tick, 1000 - (Date.now() % 1000) + 5);
}

tick();

// ---- Alineación fina de los segundos y del AM/PM con la hora ----
// El CSS ya los deja casi alineados; aquí se corrige el redondeo que hace el navegador al calcular
// el alto de línea de cada tamaño de letra. Se mide la línea base real de cada texto y se ajusta
// el margen. 0.697 = altura de los dígitos planos de Major Mono Display (en em).
const DIGIT_HEIGHT_EM = 0.697;

function baselineOf(node) {
  const probe = document.createElement('span');
  probe.style.cssText = 'display:inline-block;width:0;height:0';
  node.appendChild(probe);
  const y = probe.getBoundingClientRect().bottom;
  probe.remove();
  return y;
}

function alignSideColumn() {
  const big = el('h1');
  const small = el('s1');
  const seconds = document.querySelector('.seconds');
  const ampm = el('ampm');
  const fontSize = node => parseFloat(getComputedStyle(node).fontSize);

  // Segundos: la parte de arriba de sus dígitos coincide con la de la hora
  seconds.style.marginTop = '';
  const inkBig = baselineOf(big) - DIGIT_HEIGHT_EM * fontSize(big);
  const inkSmall = baselineOf(small) - DIGIT_HEIGHT_EM * fontSize(small);
  const baseTop = parseFloat(getComputedStyle(seconds).marginTop);
  seconds.style.marginTop = `${baseTop + (inkBig - inkSmall)}px`;

  // AM/PM: su línea base coincide con la de la hora
  if (ampm.textContent) {
    ampm.style.marginBottom = '';
    const baseBottom = parseFloat(getComputedStyle(ampm).marginBottom);
    ampm.style.marginBottom = `${baseBottom + (baselineOf(ampm) - baselineOf(big))}px`;
  }
}

alignSideColumn();
document.fonts.ready.then(alignSideColumn);
new ResizeObserver(alignSideColumn).observe(document.querySelector('.card'));
