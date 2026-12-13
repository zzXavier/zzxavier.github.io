---
title: "A Replayable Image Editing Agent"
project_group: "Image Editing and Restoration"
project_order: 4
featured: 3
description: "Comparing fixed and feedback-driven editing policies across 18 logged ComfyUI workflows."
---

I built an agent that coordinates image editing tools, limits retries and records the steps needed to replay a run. I wanted to know whether a policy that uses feedback could recover from a failure and deliver the requested edit.

## Experiment

I recorded 18 ComfyUI workflows, including invalid masks and injected rendering errors. One policy follows a fixed sequence. The other uses feedback to choose its next step. The two tests below measure different outcomes.

<div class="experiment policy-demo" data-comparison>
  <div class="switches" role="group" aria-label="Evaluation scenario" hidden>
    <button type="button" aria-pressed="true">Rendering errors</button>
    <button type="button" aria-pressed="false">Normal requests</button>
  </div>
  <div aria-live="polite">
    <div data-result>
      <h3>Did the workflow produce an image after an error?</h3>
      <ul><li>Fixed sequence <strong>2 of 2 recovered</strong></li><li>Feedback policy <strong>2 of 2 recovered</strong></li></ul>
      <p>Both policies recovered images after both injected rendering errors. This test checked whether rendering resumed.</p>
    </div>
    <div data-result>
      <h3>Did the image satisfy both editing criteria?</h3>
      <ul><li>Fixed sequence <strong>0 of 2 passed</strong></li><li>Feedback policy <strong>0 of 2 passed</strong></li></ul>
      <p>Neither policy passed both criteria on either ordinary request. A completed workflow can still yield an unusable edit.</p>
    </div>
  </div>
</div>

## What makes a run replayable?

I recorded input hashes, tool calls and stop decisions. Those fields let me check that the input stayed the same, inspect the sequence of operations and find the decision that ended a run. The comparison above summarizes outcomes across tests. It does not reconstruct individual run logs.

The next question I would test is whether feedback can identify which part of an edit failed before the agent spends another retry.
