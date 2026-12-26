---
sitemap: false
title: "A Replayable Image Editing Agent"
project_group: "Image Editing"
project_order: 4
research_interactive: true
description: "I logged 18 ComfyUI workflows to compare how fixed and feedback-driven policies respond to errors and whether the resulting images satisfy the request."
---

I built a ComfyUI agent that replaces a product’s background while trying to preserve the packaging. It can retry a failed render and reject an image that misses the request. I tested those decisions separately.

## Experiment

I recorded 18 runs across two held-out products, three policies and three conditions. The direct policy gets one attempt. The fixed policy always makes two attempts, while the feedback policy can stop after one. I counted failed tool calls against the same budget.

Each product had an ordinary request, a run with an injected failure on the first call and a run with an invalid mask. All six invalid-mask runs stopped before rendering.

<div class="experiment policy-demo" data-comparison>
  <div class="switches" role="group" aria-label="Evaluation scenario" hidden>
    <button type="button" aria-pressed="true">Rendering errors</button>
    <button type="button" aria-pressed="false">Normal requests</button>
  </div>
  <div aria-live="polite">
    <div data-result>
      <h3>Did the workflow produce an image after an error?</h3>
      <ul><li>Direct edit <strong>0 of 2 recovered</strong></li><li>Fixed sequence <strong>2 of 2 recovered</strong></li><li>Feedback policy <strong>2 of 2 recovered</strong></li></ul>
      <p>I counted recovery when a retry produced an image. All four recovered images still failed the edit checks.</p>
    </div>
    <div data-result>
      <h3>Did the image satisfy both editing criteria?</h3>
      <ul><li>Direct edit <strong>0 of 2 passed</strong></li><li>Fixed sequence <strong>0 of 2 passed</strong></li><li>Feedback policy <strong>0 of 2 passed</strong></li></ul>
      <p>A passing edit needed a mean foreground RGB error of at most 18 on a 0–255 scale and red-dominant pixels across at least 35% of the background.</p>
    </div>
  </div>
</div>

## Why the coffee tin failed

On the ordinary coffee request, retrying with a second seed cut foreground error from **19.70 to 11.63**. Red coverage rose from **9.4% to 29.2%**, still below the 35% threshold. Both retry policies used both attempts on each ordinary request, so these two cases show no saving from feedback.

## What makes a run replayable?

Offline replay checks the saved inputs, output hashes, tool calls and stop decisions. A fresh run reproduced all 18 final decisions and attempt counts. None of the 14 regenerated candidate images matched the original bytes exactly. The largest mean absolute RGB difference was 0.014 on the 0–255 scale.
