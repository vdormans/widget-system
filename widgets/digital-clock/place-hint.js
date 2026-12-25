/**
 * place-hint.js
 * Ayuda para el campo "Otro lugar" (solo en configure.html):
 *  - autocompletado con estados de EE. UU. y zonas horarias estándar
 *  - mensaje debajo del campo que confirma si el lugar se reconoce y qué hora es allí
 */
import { resolvePlace, getPlaceSuggestions } from './timezones.js';

export function setupPlaceField(inputEl) {
  const list = document.createElement('datalist');
  list.id = 'place-suggestions';
  getPlaceSuggestions().forEach(value => {
    const option = document.createElement('option');
    option.value = value;
    list.appendChild(option);
  });
  document.body.appendChild(list);
  inputEl.setAttribute('list', list.id);
  inputEl.setAttribute('autocomplete', 'off');

  const hint = document.createElement('p');
  hint.className = 'place-hint';
  hint.setAttribute('role', 'status');
  inputEl.insertAdjacentElement('afterend', hint);

  function update() {
    const text = inputEl.value.trim();
    hint.classList.remove('is-error');
    if (!text) {
      hint.textContent = '';
      return;
    }
    const place = resolvePlace(text);
    if (place) {
      const time = new Intl.DateTimeFormat('es', {
        timeZone: place.tz, hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
      }).format(new Date());
      hint.textContent = `✓ ${place.city}: ahora son las ${time}`;
    } else {
      hint.classList.add('is-error');
      hint.textContent = 'No reconozco ese lugar. Prueba con un estado de EE. UU. (ej. Virginia) o una zona como America/Chicago. Mientras tanto se usa el país elegido en la lista.';
    }
  }

  inputEl.addEventListener('input', update);
  update();
}
