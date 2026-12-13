(() => {
  const study = document.querySelector('.caption-study');
  const regions = study.querySelector('.switches');
  const lenses = regions.querySelectorAll('button');
  for (const lens of lenses) {
    lens.addEventListener('click', () => {
      study.dataset.focus = lens.dataset.focus;
      for (const item of lenses) {
        item.setAttribute('aria-pressed', String(lens === item));
      }
    });
  }
  regions.hidden = false;

  const bench = document.querySelector('.edit-bench');
  const rows = JSON.parse(bench.querySelector('script[type="application/json"]').textContent);
  const controls = bench.querySelector('.bench-controls');
  const models = controls.querySelectorAll('button');
  const task = controls.querySelector('select');
  const tables = bench.querySelectorAll('table');
  const delta = bench.querySelector('.bench-delta');
  const signed = (number, places) => (number > 0 ? '+' : '') + number.toFixed(places);
  function update(model) {
    const data = rows.filter(row => row.model === model && row.task === task.value);
    const original = data.find(row => row.method === 'Original');
    const corrected = data.find(row => row.method === 'Drift correction');
    for (const button of models) {
      button.setAttribute('aria-pressed', String(button.dataset.model === model));
    }
    for (const table of tables) {
      table.hidden = table.dataset.results !== model;
      if (table.hidden) continue;
      table.caption.textContent = model + ' · ' + task.value + ' · ' + original.n
        + ' requests · ' + original.bg_n + ' with background pixels';
      for (const tr of table.tBodies[0].rows) {
        const row = data.find(item => item.method === tr.cells[0].textContent.trim());
        ['clip', 'lpips', 'psnr'].forEach((field, i) => {
          tr.cells[i + 1].textContent = Number(row[field]).toFixed(3);
        });
      }
    }
    const change = 100 * (Number(corrected.lpips) / Number(original.lpips) - 1);
    delta.textContent = 'Drift correction vs. original · CLIP ' + signed(corrected.clip - original.clip, 3)
      + ' · Background LPIPS ' + signed(change, 1) + '%';
    if (Number(original.bg_n) < 5) {
      delta.textContent += '. Only ' + original.bg_n + ' requests contribute to both background scores.';
    }
  }
  for (const button of models) {
    button.addEventListener('click', () => update(button.dataset.model));
  }
  task.addEventListener('change', () => update(controls.querySelector('[aria-pressed="true"]').dataset.model));
  update(models[0].dataset.model);
  controls.hidden = false;
})();
