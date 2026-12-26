---
title: "Planar Localization with Reliability Checks"
project_group: "Visual Localization and Matching"
project_order: 1
description: "On 385 held-out HPatches pairs, the combined rule accepted 384 XFeat estimates. Of those, 29 had a mean corner error above five pixels."
---

One XFeat estimate fit its 11 inliers with a median reprojection error of **1.44 pixels**. Yet the projected image corners missed their true positions by **722 pixels** on average. All three rejection rules accepted that estimate.

## Experiment

I matched HPatches images with ORB and XFeat, then used the same MAGSAC estimator to fit a homography. The combined rule rewards a high inlier fraction and broad spatial coverage in both views. It penalizes large reprojection errors.

I calibrated each rule on 195 development pairs, choosing the highest coverage that reached 90% precision. I then froze the thresholds and tested 385 pairs from 77 other sequences. I counted an estimate as incorrect when its mean four-corner error exceeded five pixels after resizing the longer side to at most 480 pixels.

<div class="table-scroll" tabindex="0" role="region" aria-label="Held-out planar localization results">
  <table class="evidence-table">
    <thead>
      <tr><th scope="col">Matcher and rule</th><th scope="col">Accepted</th><th scope="col">Incorrect among accepted</th></tr>
    </thead>
    <tbody>
      <tr><th scope="row">ORB · combined</th><td>348/385</td><td>53/348</td></tr>
      <tr><th scope="row">XFeat · match count</th><td>385/385</td><td>30/385</td></tr>
      <tr><th scope="row">XFeat · inlier fraction</th><td>383/385</td><td>28/383</td></tr>
      <tr><th scope="row">XFeat · combined</th><td>384/385</td><td>29/384</td></tr>
    </tbody>
  </table>
</div>

## What did the extra checks catch?

All three XFeat rules accepted **355 correct estimates**. The combined rule let through one more incorrect estimate than the inlier fraction alone. Its median error of 1.07 pixels among accepted pairs hides the extreme failure above, from frames 1 and 6 of `v_calder`.

These pairs share a plane. Testing whether the system can reject unrelated images would require a separate set of negative pairs.
