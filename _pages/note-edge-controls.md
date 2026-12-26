---
layout: single
title: "Changing the baseline reversed the mask expansion result"
permalink: /notes/edge-controls/
author_profile: true
description: "Of 100 requests, 81 had measurable backgrounds. Attention caused less background change than a uniform update of equal strength, but more than a geometric expansion of equal area."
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

If an edit stops at the edge of a mask, should the model use the changed words in the prompt to decide where to extend it? I tested this on 100 PIE-Bench development requests. Of these, **81 had background pixels to evaluate**. Changing the baseline reversed which method better preserved the background.

## What counts as a fair comparison?

I reused two cached U-Net passes per request. Only the last update changed. A narrow band around the automatically detected source region was eligible for extra editing. The proposed rule favored locations where attention to the changed words increased.

I matched **strength** by spreading an update across the band with the same total L2 norm. I matched **area** by choosing the same number of locations, starting with those nearest the source region. I also kept the original output with no expansion.

{% include boundary-plot.html %}

The attention rule disturbed the background less than a uniform change of the same strength. But choosing the nearest locations by geometry preserved more background at the same area. Keeping the boundary fixed did best of all.

## Did the extra space help complete the edit?

Against no expansion, the mean text–image alignment score in the edited region (CLIP) changed by **+0.010**, with a 95% interval of **−0.040 to +0.059**. The automatic review counted 20 successes instead of 19. The extra success came from a previously uncertain case. None of the 35 clear failures became a success.

I stopped at the 100-request development set. The background cost was measurable, and the evidence for better instruction following was too weak to justify a 700-request run.

<details class="note-method">
  <summary>Which requests entered each estimate?</summary>
  <p>I fixed seed 42 and used the same SD-Turbo predictions for every comparison. The update was active on 51 requests. The other 49 reused the original output and stayed in the analysis. All 100 requests contributed to CLIP and the automatic verdicts. I resampled source images in pairs across conditions 10,000 times for the 95% intervals.</p>
</details>
