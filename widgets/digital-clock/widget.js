import schema from './schema.js';
import { readParams } from '../../shared/config-engine.js';
import { resolveTimezone } from './timezones.js';

const config = readParams(schema);

const root = document.documentElement.style;
root.setProperty('--bg', config.bg);
root.setProperty('--text', config.text);
root.setProperty('--radius', `${config.borderRadius}px`);
root.setProperty('--right-bg', config.rightBg);
root.setProperty('--right-text', config.rightText);

// Etiquetas inferiores (opcionales: si están vacías no se muestran)
const leftText = (config.leftLabel || '').trim();
const rightText = (config.rightLabel || '').trim();
document.getElementById('left-label').textContent = leftText;
document.getElementById('right-label').textContent = rightText;
document.getElementById('footer').classList.toggle('is-empty', !leftText && !rightText);

// Zona horaria elegida (undefined = hora del dispositivo). Si el navegador no la reconoce, se usa la local.
let timeZone = resolveTimezone(config.timezone);
try {
  new Intl.DateTimeFormat('es', { timeZone });
} catch {
  timeZone = undefined;
}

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
  const now = new Date();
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
