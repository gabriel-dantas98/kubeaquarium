import { isSubmarineModel, SUBMARINE_MODELS, type SubmarineModelId } from '../submarine';
import './vehicle.css';

const portraits = import.meta.glob<string>('./fleet/*.webp', { eager: true, query: '?inline', import: 'default' });

/** Native radio inputs support arrow keys and announce the current selection. */
export function mountVehicleSelector(container: HTMLElement, onChange: (model: SubmarineModelId) => void): void {
  const section = document.createElement('fieldset');
  section.className = 'vehicle-settings';
  const legend = document.createElement('legend');
  legend.textContent = 'YOUR SUBMARINE';
  const grid = document.createElement('div');
  grid.id = 'submarine-model';
  const description = document.createElement('p');
  description.setAttribute('aria-live', 'polite');
  const hint = document.createElement('small');
  hint.textContent = 'Select Dive to pilot your vessel.';
  section.append(legend, grid, description, hint);
  container.prepend(section);

  let selected: SubmarineModelId = 'nautilus';
  try {
    const saved = localStorage.getItem('kubeaquarium.submarine');
    if (isSubmarineModel(saved)) selected = saved;
  } catch { /* Selection also works without browser storage. */ }

  for (const model of SUBMARINE_MODELS) {
    const label = document.createElement('label');
    label.style.setProperty('--paint', model.color);
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'submarine';
    input.value = model.id;
    const image = document.createElement('img');
    image.alt = '';
    image.src = portraits['./fleet/' + model.id + '.webp'];
    label.append(input, image, model.name);
    grid.append(label);
    function apply() {
      input.checked = true;
      description.textContent = model.description;
      section.style.setProperty('--vessel-color', model.color);
      onChange(model.id);
    }
    input.addEventListener('change', () => {
      apply();
      try { localStorage.setItem('kubeaquarium.submarine', model.id); } catch { /* Storage disabled. */ }
    });
    if (model.id === selected) apply();
  }
}
