(() => {
  // Leave all examples and measurements readable if JavaScript is disabled.
  function switchPanels(scope, selector) {
    const controls = scope.querySelector('.switches');
    const choices = controls.querySelectorAll('button');
    const panels = scope.querySelectorAll(selector);
    function show(index) {
      choices.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
      panels.forEach((panel, i) => { panel.hidden = i !== index; });
    }
    if (!choices.length || choices.length !== panels.length) return;
    show(0);
    choices.forEach((button, i) => button.addEventListener('click', () => show(i)));
    controls.hidden = false;
  }

  document.querySelectorAll('[data-comparison]').forEach(section => switchPanels(section, '[data-result]'));

  document.querySelectorAll('.edit-gallery').forEach(study => {
    switchPanels(study, '.study-example');
    const toggle = study.querySelector('.view-switch');
    const panes = study.querySelectorAll('.image-panes');

    function sync(pane) {
      const slider = pane.querySelector('input');
      const split = Number(slider.value);
      pane.style.setProperty('--split', split + '%');
      slider.setAttribute('aria-valuetext', split + '% original, ' + (100 - split) + '% edited');
      pane.querySelector('.input span').hidden = !slider.hidden && split < 24;
      pane.querySelector('.output span').hidden = !slider.hidden && split > 76;
    }
    panes.forEach(pane => pane.querySelector('input').addEventListener('input', () => sync(pane)));
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      const overlay = study.classList.toggle('overlay');
      toggle.setAttribute('aria-pressed', String(overlay));
      toggle.querySelector('span').textContent = overlay ? 'Side by side' : 'Drag to compare';
      panes.forEach(pane => {
        pane.querySelector('input').hidden = !overlay;
        pane.querySelector('.edit-divider').hidden = !overlay;
        sync(pane);
      });
      if (overlay) study.querySelector('.study-example:not([hidden]) input').focus({ preventScroll: true });
    });
  });

  document.querySelectorAll('[data-timings]').forEach(demo => {
    const controls = demo.querySelector('.timing-control');
    const button = controls.querySelector('button');
    const status = controls.querySelector('[role=status]');
    const bars = [...demo.querySelectorAll('.measure')].map(row => ({
      bar: row.querySelector('.bar'),
      duration: parseFloat(row.lastElementChild.textContent) * 1000
    }));
    controls.hidden = false;
    button.addEventListener('click', () => {
      button.disabled = true;
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const start = performance.now();
      let finished = 0;
      const slow = Math.max(...bars.map(item => item.duration));
      status.textContent = 'Timing replay started';
      function tick(now) {
        const elapsed = now - start;
        bars.forEach(({bar, duration}) => {
          const fraction = Math.max(0, Math.min(1, elapsed / duration));
          bar.style.transform = 'scaleX(' + (reduced ? Math.floor(fraction) : fraction) + ')';
        });
        if (elapsed >= slow) {
          status.textContent = 'All runs finished · ' + (slow / 1000).toFixed(3) + ' s';
          button.disabled = false;
        } else {
          if (!reduced) {
            const count = bars.filter(item => elapsed >= item.duration).length;
            if (count !== finished) {
              finished = count;
              status.textContent = count + ' of ' + bars.length + ' finished';
            }
          }
          requestAnimationFrame(tick);
        }
      }
      requestAnimationFrame(tick);
    });
  });
})();
