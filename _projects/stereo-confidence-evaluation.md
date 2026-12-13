---
title: "Confidence and Occlusion in Stereo Matching"
project_group: "Visual Localization and Matching"
project_order: 3
featured: 3
description: "I tested how a left–right consistency check changes disparity error and pixel coverage on three held-out Middlebury scenes."
---

Stereo matching estimates how far a point shifts between two views. On a blank wall or a repeating pattern, several matches can look plausible. A point hidden in one view may have no match at all.

## Experiment

I compared SGBM and RAFT-Stereo on three held-out Middlebury scenes. To check an estimate, I followed the match from the left image to the right and back. A round trip that lands far from its starting point gives a reason to question the match.

The charts show RAFT-Stereo on **Adirondack** with a one-pixel cutoff. I measured disparity error on the retained pixels and tracked what fraction of the original valid pixels remained.

<div class="experiment" data-comparison>
  <div class="switches" role="group" aria-label="Stereo metric" hidden>
    <button type="button" aria-pressed="true">Disparity error</button>
    <button type="button" aria-pressed="false">Pixel coverage</button>
  </div>
  <div aria-live="polite">
    <div data-result>
      {% include experiment-chart.html project=page %}
      <p>{{ chart.detail }}</p>
    </div>
    <div data-result>
      {% include experiment-chart.html project=page alternate=true %}
      <p>{{ chart.alternate.detail }}</p>
    </div>
  </div>
</div>

## Which pixels count?

The filter left the disparity estimates unchanged. It reduced the error from **0.426 to 0.260 pixels** by excluding some estimates from the calculation. That left **87.8% coverage** on this scene. For applications that need a depth estimate at every pixel, those gaps still need to be filled.
