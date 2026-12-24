import { TIMEZONE_LABELS, AUTO_LABEL } from './timezones.js';

export default {
  id: 'digital-clock',
  name: 'Reloj Digital',
  params: {
    timezone:    { type: 'select', label: 'País / zona horaria', options: TIMEZONE_LABELS, default: AUTO_LABEL },
    format:      { type: 'select', label: 'Formato de hora', options: ['24h', '12h'], default: '24h' },
    dateFormat:  { type: 'select', label: 'Formato de la fecha', options: ['Día y número', 'Día, número y mes'], default: 'Día y número' },

    leftLabel:   { type: 'text',  label: 'Etiqueta izquierda (opcional)', default: '', placeholder: 'Ej. Madrid' },
    rightLabel:  { type: 'text',  label: 'Etiqueta derecha (opcional)',   default: '', placeholder: 'Ej. Tío Toño' },
    rightBg:     { type: 'color', label: 'Fondo de la etiqueta derecha',  default: '#ff4d00' },
    rightText:   { type: 'color', label: 'Texto de la etiqueta derecha',  default: '#ffffff' },

    bg:          { type: 'color', label: 'Fondo del widget',  default: '#000000' },
    text:        { type: 'color', label: 'Color del texto',   default: '#ffffff' },
    borderRadius:{ type: 'range', label: 'Bordes redondeados (px)', default: 16, min: 0, max: 60, step: 1 }
  }
};
