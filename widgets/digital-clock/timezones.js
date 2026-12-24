/**
 * timezones.js
 * Lista de países/ciudades que se pueden elegir en el configurador del Reloj Digital.
 * Cada entrada asocia un nombre legible (el que se ve en el desplegable) con su zona
 * horaria IANA. El cambio de horario de verano lo resuelve el navegador (Intl) solo.
 *
 * Para agregar un país: sumar una línea en TIMEZONES, en orden alfabético.
 */

export const AUTO_LABEL = 'Automática (hora de mi dispositivo)';

export const TIMEZONES = [
  { label: 'Alemania (Berlín)',                 tz: 'Europe/Berlin' },
  { label: 'Arabia Saudita (Riad)',             tz: 'Asia/Riyadh' },
  { label: 'Argentina (Buenos Aires)',          tz: 'America/Argentina/Buenos_Aires' },
  { label: 'Australia (Sídney)',                tz: 'Australia/Sydney' },
  { label: 'Bolivia (La Paz)',                  tz: 'America/La_Paz' },
  { label: 'Brasil (São Paulo)',                tz: 'America/Sao_Paulo' },
  { label: 'Canadá (Toronto)',                  tz: 'America/Toronto' },
  { label: 'Chile (Santiago)',                  tz: 'America/Santiago' },
  { label: 'China (Shanghái)',                  tz: 'Asia/Shanghai' },
  { label: 'Colombia (Bogotá)',                 tz: 'America/Bogota' },
  { label: 'Corea del Sur (Seúl)',              tz: 'Asia/Seoul' },
  { label: 'Costa Rica (San José)',             tz: 'America/Costa_Rica' },
  { label: 'Cuba (La Habana)',                  tz: 'America/Havana' },
  { label: 'Ecuador (Quito)',                   tz: 'America/Guayaquil' },
  { label: 'Egipto (El Cairo)',                 tz: 'Africa/Cairo' },
  { label: 'El Salvador (San Salvador)',        tz: 'America/El_Salvador' },
  { label: 'Emiratos Árabes Unidos (Dubái)',    tz: 'Asia/Dubai' },
  { label: 'España (Madrid)',                   tz: 'Europe/Madrid' },
  { label: 'Estados Unidos (Chicago)',          tz: 'America/Chicago' },
  { label: 'Estados Unidos (Denver)',           tz: 'America/Denver' },
  { label: 'Estados Unidos (Los Ángeles)',      tz: 'America/Los_Angeles' },
  { label: 'Estados Unidos (Nueva York)',       tz: 'America/New_York' },
  { label: 'Filipinas (Manila)',                tz: 'Asia/Manila' },
  { label: 'Francia (París)',                   tz: 'Europe/Paris' },
  { label: 'Guatemala (Ciudad de Guatemala)',   tz: 'America/Guatemala' },
  { label: 'Honduras (Tegucigalpa)',            tz: 'America/Tegucigalpa' },
  { label: 'India (Nueva Delhi)',               tz: 'Asia/Kolkata' },
  { label: 'Indonesia (Yakarta)',               tz: 'Asia/Jakarta' },
  { label: 'Irlanda (Dublín)',                  tz: 'Europe/Dublin' },
  { label: 'Israel (Jerusalén)',                tz: 'Asia/Jerusalem' },
  { label: 'Italia (Roma)',                     tz: 'Europe/Rome' },
  { label: 'Japón (Tokio)',                     tz: 'Asia/Tokyo' },
  { label: 'Marruecos (Casablanca)',            tz: 'Africa/Casablanca' },
  { label: 'México (Ciudad de México)',         tz: 'America/Mexico_City' },
  { label: 'México (Tijuana)',                  tz: 'America/Tijuana' },
  { label: 'Nicaragua (Managua)',               tz: 'America/Managua' },
  { label: 'Nigeria (Lagos)',                   tz: 'Africa/Lagos' },
  { label: 'Nueva Zelanda (Auckland)',          tz: 'Pacific/Auckland' },
  { label: 'Países Bajos (Ámsterdam)',          tz: 'Europe/Amsterdam' },
  { label: 'Panamá (Ciudad de Panamá)',         tz: 'America/Panama' },
  { label: 'Paraguay (Asunción)',               tz: 'America/Asuncion' },
  { label: 'Perú (Lima)',                       tz: 'America/Lima' },
  { label: 'Polonia (Varsovia)',                tz: 'Europe/Warsaw' },
  { label: 'Portugal (Lisboa)',                 tz: 'Europe/Lisbon' },
  { label: 'Puerto Rico (San Juan)',            tz: 'America/Puerto_Rico' },
  { label: 'Reino Unido (Londres)',             tz: 'Europe/London' },
  { label: 'República Dominicana (Santo Domingo)', tz: 'America/Santo_Domingo' },
  { label: 'Rusia (Moscú)',                     tz: 'Europe/Moscow' },
  { label: 'Sudáfrica (Johannesburgo)',         tz: 'Africa/Johannesburg' },
  { label: 'Suecia (Estocolmo)',                tz: 'Europe/Stockholm' },
  { label: 'Suiza (Zúrich)',                    tz: 'Europe/Zurich' },
  { label: 'Tailandia (Bangkok)',               tz: 'Asia/Bangkok' },
  { label: 'Turquía (Estambul)',                tz: 'Europe/Istanbul' },
  { label: 'Uruguay (Montevideo)',              tz: 'America/Montevideo' },
  { label: 'Venezuela (Caracas)',               tz: 'America/Caracas' }
];

export const TIMEZONE_LABELS = [AUTO_LABEL, ...TIMEZONES.map(t => t.label)];

// Devuelve la zona IANA de una etiqueta, o undefined (= hora del dispositivo)
export function resolveTimezone(label) {
  const found = TIMEZONES.find(t => t.label === label);
  return found ? found.tz : undefined;
}
