'use strict';
const guide = document.querySelector('#preparar');
const boxes = Array.from(guide.querySelectorAll('input[type=checkbox]'));
const progress = document.querySelector('#avance');
const template = document.querySelector('#borrador');
const copyButton = document.querySelector('#copiar');
const status = document.querySelector('#copia-estado');
function updateProgress() {
  const n = boxes.filter(box => box.checked).length;
  progress.textContent = n === 3 ? '3 de 3 listos. Ya tienes qué contar.' : n + ' de 3 listos';
}
for (const box of boxes) box.addEventListener('change', updateProgress);
updateProgress();
copyButton.hidden = false;
copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(template.value);
    status.textContent = 'Plantilla copiada.';
  } catch {
    template.hidden = false;
    template.focus();
    template.select();
    status.textContent = 'La plantilla está seleccionada. Cópiala manualmente.';
  }
});
