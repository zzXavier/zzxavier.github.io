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
})();
