---
title: "A Replayable Image Editing Agent"
project_group: "Image Editing and Restoration"
project_order: 4
research_interactive: true
description: "I logged 18 ComfyUI workflows to compare how fixed and feedback-driven policies respond to errors and whether the resulting images satisfy the request."
---

I built an agent that coordinates image editing tools, limits retries and records each decision. I tested whether it could recover from a rendering error and whether its images met the editing criteria.

## Experiment

I recorded 18 ComfyUI workflows, including runs with invalid masks and injected rendering errors. One policy followed a fixed sequence. The other chose its next step from feedback. The two tests below show how each policy handled two errors and two ordinary requests.

<div class="experiment policy-demo" data-comparison>
  <div class="switches" role="group" aria-label="Evaluation scenario" hidden>
    <button type="button" aria-pressed="true">Rendering errors</button>
    <button type="button" aria-pressed="false">Normal requests</button>
  </div>
  <div aria-live="polite">
    <div data-result>
      <h3>Did the workflow produce an image after an error?</h3>
      <ul><li>Fixed sequence <strong>2 of 2 recovered</strong></li><li>Feedback policy <strong>2 of 2 recovered</strong></li></ul>
      <p>I counted a recovery whenever rendering resumed and produced an image. I assessed the requested changes separately.</p>
    </div>
    <div data-result>
      <h3>Did the image satisfy both editing criteria?</h3>
      <ul><li>Fixed sequence <strong>0 of 2 passed</strong></li><li>Feedback policy <strong>0 of 2 passed</strong></li></ul>
      <p>Each image had to meet both editing criteria to pass. With only two ordinary requests, the results give little evidence for choosing between policies.</p>
    </div>
  </div>
</div>

## What makes a run replayable?

I recorded input hashes, tool calls and stop decisions. These let me verify which inputs stayed fixed, trace the sequence of operations and identify the decision that ended a run.

The next question I would test is whether feedback can identify which part of an edit failed before the agent spends another retry.
