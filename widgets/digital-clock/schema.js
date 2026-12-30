import { TIMEZONE_LABELS, AUTO_LABEL } from './timezones.js';

export default {
  id: 'digital-clock',
  name: 'Reloj Digital',
  params: {
    timezone: { type: 'select', label: 'País / zona horaria', options: TIMEZONE_LABELS, default: AUTO_LABEL },
    customPlace: {
      type: 'text',
      label: 'Otro lugar (opcional)',
      default: '',
      placeholder: 'Ej. Iquique, GMT-3 o America/Chicago',
      helpItems: [
        {
          label: '¿Cuándo usar este campo?',
          content: 'Si el lugar que buscas no está en la lista de países, escríbelo aquí y tendrá prioridad sobre la lista. Acepta ciudades (ej. <em>Iquique</em>), estados de EE. UU. (ej. <em>Virginia</em>), un GMT (ej. <em>GMT-3</em>, que queda fijo todo el año) o cualquier zona horaria estándar con el formato <em>Continente/Ciudad</em> (ej. <em>America/Chicago</em>). Al escribir se sugieren opciones.<br><br>Virginia, Florida, Georgia y Nueva York comparten la misma hora (<em>America/New_York</em>).'
        },
        {
          label: 'Lista completa de zonas horarias',
          content: '<a href="https://es.wikipedia.org/wiki/Anexo:Zonas_horarias_de_la_base_de_datos_tz" target="_blank" rel="noopener">Ver lista en Wikipedia</a>'
        }
      ]
    },
    format:      { type: 'select', label: 'Formato de hora', options: ['24h', '12h'], default: '24h' },
    dateFormat:  { type: 'select', label: 'Formato de la fecha', options: ['Día y número', 'Día, número y mes'], default: 'Día y número' },

    leftLabelMode: { type: 'select', label: 'Etiqueta izquierda automática', options: ['Ciudad', 'País', 'Ninguna'], default: 'Ciudad' },
    leftLabel:   { type: 'text',  label: 'Etiqueta izquierda (opcional, reemplaza a la automática)', default: '', placeholder: 'Ej. Madrid' },
    rightLabel:  { type: 'text',  label: 'Etiqueta derecha (opcional)',   default: '', placeholder: 'Ej. Tío Toño' },
    rightBg:     { type: 'color', label: 'Fondo de la etiqueta derecha',  default: '#ff4d00' },
    rightText:   { type: 'color', label: 'Texto de la etiqueta derecha',  default: '#ffffff' },

    bg:            { type: 'color',   label: 'Fondo del widget',  default: '#000000' },
    transparentBg: { type: 'boolean', label: 'Fondo transparente (adopta el fondo de Notion)', default: false },
    text:          { type: 'color',   label: 'Color del texto',   default: '#ffffff' },
    borderRadius:  { type: 'range',   label: 'Bordes redondeados (px)', default: 16, min: 0, max: 60, step: 1 }
  }
};
