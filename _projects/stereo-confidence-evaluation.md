---
sitemap: false
title: "Confidence and Occlusion in Stereo Matching"
project_group: "Visual Localization and Matching"
project_order: 3
featured: 3
description: "I tested how a left–right consistency check changes disparity error and pixel coverage on three held-out Middlebury scenes."
---

A stereo match can survive a round trip between the left and right images and still land on the wrong surface. I tested where a one-pixel consistency check helps and where it leaves unreliable depth estimates.

## Experiment

I ran OpenCV SGBM and RAFT-Stereo in both directions on three held-out Middlebury scenes at 384 pixels wide. RAFT-Stereo used the SceneFlow-only checkpoint and 12 recurrent updates per direction. I kept a prediction if the left and right disparities agreed within one pixel.

The charts show RAFT-Stereo on **Adirondack**. Error is the mean absolute disparity error among retained pixels. Coverage uses all pixels with valid ground truth as its denominator.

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

On Adirondack, the filter kept 88,811 of 101,161 pixels. **Every retained disparity stayed unchanged.** Discarding the other estimates lowered the average error. The table shows the same comparison on all three scenes.

<div class="table-scroll" tabindex="0" role="region" aria-label="RAFT-Stereo mean disparity error in pixels and coverage">
  <table class="evidence-table">
    <thead>
      <tr><th scope="col">Scene</th><th scope="col">All (px)</th><th scope="col">Kept (px)</th><th scope="col">Coverage</th></tr>
    </thead>
    <tbody>
      <tr><th scope="row">Adirondack</th><td>0.426</td><td>0.260</td><td>87.8%</td></tr>
      <tr><th scope="row">Piano</th><td>0.575</td><td>0.422</td><td>81.2%</td></tr>
      <tr><th scope="row">Shelves</th><td>0.533</td><td>0.463</td><td>91.1%</td></tr>
    </tbody>
  </table>
</div>

Before filtering, RAFT-Stereo covered 100% of valid pixels in each scene. SGBM covered 79.1–81.3%, so their initial error averages describe different pixel sets.

## The pattern reversed near occlusions

I used ground truth to flag pixels that projected outside the other image or disagreed by more than one pixel across views. This gives an approximate occlusion mask for evaluation.

Inside that mask on Adirondack, only **954 of 8,192 pixels** passed. Mean error rose from **1.490 to 3.476 pixels** on the retained subset. Error also rose inside the masks on Piano and Shelves. The whole-scene averages hid this failure in all three cases.
