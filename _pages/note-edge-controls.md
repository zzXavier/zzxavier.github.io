---
layout: single
title: "Matching the area changed the verdict on mask expansion"
permalink: /notes/edge-controls/
author_profile: true
description: "Of 100 edits, 81 had background pixels to score. Attention disturbed them less than a uniform update of equal strength. Picking the same number of locations by distance alone did better still."
research_note: true
related_note: /notes/pixel-pasteback/
experiment_date: "2026-11-27"
topic: "Boundary selection"
contrasts:
  - control: "Uniform update of equal strength"
    short: Equal norm
    estimate: -0.395
    low: -0.578
    high: -0.227
  - control: "Geometric expansion of equal area"
    short: Equal area
    estimate: "0.350"
    low: 0.178
    high: 0.541
  - control: "No expansion"
    short: No growth
    estimate: 0.843
    low: 0.575
    high: 1.138
---

Suppose an edit needs a little room beyond the edge of a mask. Which pixels should get it? The idea here was to let attention to the changed words in the prompt pick the locations.

Two comparisons gave opposite answers on the same images.

* **Match the strength.** Spread the extra update uniformly along the boundary, keeping its total L2 norm fixed. Attention disturbed the background less.
* **Match the area.** Allow the same number of locations to change, choosing those closest to the mask. This simpler rule preserved more of the background than attention did.

Of the 100 PIE-Bench development requests, 81 had background pixels to score. On those 81, leaving the mask alone gave the lowest mean background error of all four settings.

{% include boundary-plot.html %}

## Why stop at 100 requests?

More background change might have been worth it if the edit finally worked. The two-model automatic check counted 19 successes without expansion and 20 with attention. The one new success had been uncertain. **None of the 35 clear failures became a success.**

Across all 100 requests, the mean change in edited-region CLIP was +0.010 relative to no expansion. The 95% interval ran from −0.040 to +0.059. That was too little evidence of a better edit to justify testing this rule on all 700 requests.

<details class="note-method">
  <summary>How the controls were matched</summary>
  <p>All conditions reused the same two cached SD-Turbo U-Net passes per request (seed 42). Only the last update changed. The attention rule selected locations in a narrow band outside the detected source region where attention to the changed words had increased.</p>
  <p>The rule triggered on 51 requests. The other 49 kept their original outputs and stayed in the analysis. All 100 entered the CLIP and automatic comparisons. The intervals use 10,000 paired bootstrap samples grouped by source image.</p>
</details>
