(() => {
  // Figure 3, left to right. Each crop is 1018 × 310 pixels in the 3200 × 980 source.
  const pairs = {
    '0168': {
      x: 35, scene: 'A domed basilica seen from two angles',
      raw: { matches: 1593, inliers: 829 }, filtered: { matches: 1434, inliers: 822 }
    },
    '0211': {
      x: 1090, scene: 'A wide view of a square and the facade beyond it',
      raw: { matches: 1585, inliers: 665 }, filtered: { matches: 1427, inliers: 691 }
    },
    '0662': {
      x: 2145, scene: 'Pedestrians in front of a gate with repeating columns',
      raw: { matches: 1682, inliers: 845 }, filtered: { matches: 1514, inliers: 892 }
    }
  };
  const ratio = ({ inliers, matches }) => (100 * inliers / matches).toFixed(1) + '%';
  const count = ({ inliers, matches }) => inliers + ' of ' + matches.toLocaleString('en-US');

  document.querySelectorAll('[data-match-viewer]').forEach(viewer => {
    const frame = viewer.querySelector('.mv-frame');
    const slider = frame.querySelector('input');
    const buttons = viewer.querySelectorAll('.mv-pairs button');
    const report = viewer.querySelector('.mv-report');
    const counts = report.querySelector('.mv-counts');
    const leftLabel = frame.querySelector('.mv-before span');
    const rightLabel = frame.querySelector('.mv-after span');

    function select(button) {
      const { x, raw, filtered, scene } = pairs[button.value];
      frame.style.setProperty('--mv-x', (-100 * x / 1018) + '%');
      buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      report.querySelector('.mv-scene').textContent = 'Pair ' + button.value + '. ' + scene + '. ';
      report.querySelector('.mv-ratios').textContent = ratio(raw) + ' → ' + ratio(filtered);
      if (counts) {
        counts.textContent = 'RANSAC accepted ' + count(raw) + ' XFeat matches and ' +
          count(filtered) + ' matches with MFilter.';
      }
    }

    function compare() {
      const split = Number(slider.value);
      frame.style.setProperty('--mv-split', split + '%');
      slider.setAttribute('aria-valuetext', split + '% XFeat, ' + (100 - split) + '% MFilter');
      leftLabel.hidden = split < 24;
      rightLabel.hidden = split > 76;
    }

    buttons.forEach(button => button.addEventListener('click', () => select(button)));
    slider.addEventListener('input', compare);
    select(buttons[0]);
    compare();
    viewer.querySelector('.mv-original').hidden = true;
    viewer.querySelector('.mv-live').hidden = false;
    report.hidden = false;
  });
})();
