// The archived reference uses the browser's own date input and its native popup.
export const datePickerDocument = `<!doctype html>
<html lang="it">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  :root { color-scheme: dark; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, sans-serif; }
  label { position: absolute; inset: 0; display: flex; align-items: center;
    padding: 0 12px; color: #E8EDF2; background: #0D1117;
    box-shadow: inset 0 0 0 1px #34475C; border-radius: 8px; overflow: hidden; }
  label:focus-within { box-shadow: inset 0 0 0 2px #7797BA; }
  input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0;
    opacity: 0; font-size: 16px; }
  span { pointer-events: none; }
</style>
<label><span aria-hidden="true"></span><input type="date" required></label>
<script>
  const field = document.querySelector('input');
  const display = document.querySelector('span');
  let state;
  window.updateDateField = next => {
    state = next;
    field.min = next.minimum;
    field.max = next.maximum;
    field.value = next.value;
    field.setAttribute('aria-label', next.label + ', ' + next.display);
    display.textContent = next.display;
    display.style.fontSize = next.fontSize + 'px';
  };
  field.addEventListener('click', () => {
    if (typeof field.showPicker === 'function') {
      try { field.showPicker(); } catch { /* The browser handles the tap itself. */ }
    }
  });
  field.addEventListener('change', () => {
    if (!state) return;
    if (!field.validity.valid) {
      field.value = state.value;
      return;
    }
    window.ReactNativeWebView.postMessage(field.value);
  });
</script>
</html>`;
