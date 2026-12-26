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
  const comparison = bench.querySelector('.bench-reference');
  const reference = comparison.querySelector('select');
  const tables = bench.querySelectorAll('table');
  const delta = bench.querySelector('.bench-delta');
  const signed = (number, places) => (number > 0 ? '+' : '') + number.toFixed(places);
  function update(model) {
    const data = rows.filter(row => row.model === model && row.task === task.value);
    const baseline = data.find(row => row.method === reference.value);
    const corrected = data.find(row => row.method === 'Drift correction');
    for (const button of models) {
      button.setAttribute('aria-pressed', String(button.dataset.model === model));
    }
    for (const table of tables) {
      table.hidden = table.dataset.results !== model;
      if (table.hidden) continue;
      table.caption.textContent = model + ' · ' + task.value + ' · ' + baseline.n
        + ' requests · ' + baseline.bg_n + ' with background pixels';
      for (const tr of table.tBodies[0].rows) {
        const row = data.find(item => item.method === tr.cells[0].textContent.trim());
        ['clip', 'lpips', 'psnr'].forEach((field, i) => {
          tr.cells[i + 1].textContent = Number(row[field]).toFixed(3);
        });
      }
    }
    const change = 100 * (corrected.lpips / baseline.lpips - 1);
    delta.textContent = 'Change in background LPIPS ' + signed(change, 1) + '%'
      + ' · PSNR ' + signed(corrected.psnr - baseline.psnr, 2) + ' dB'
      + ' · CLIP ' + signed(corrected.clip - baseline.clip, 3);
    if (Number(baseline.bg_n) < 5) {
      delta.textContent += '. Only ' + baseline.bg_n + ' requests contribute to both background scores.';
    }
  }
  for (const button of models) {
    button.addEventListener('click', () => update(button.dataset.model));
  }
  const refresh = () => update(controls.querySelector('[aria-pressed="true"]').dataset.model);
  task.addEventListener('change', refresh);
  reference.addEventListener('change', refresh);
  comparison.hidden = false;
  update(models[0].dataset.model);
  controls.hidden = false;
})();
