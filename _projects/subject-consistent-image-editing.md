---
title: "Subject Consistency in Personalized Generation and Local Editing"
project_group: "Image Editing and Restoration"
project_order: 2
featured: 1
description: "Testing whether IP-Adapter preserves the product and still delivers the requested background."
---

I wanted to change the background of a product photo without changing the product itself. If the output looked more like the reference, had the edit actually improved?

## Experiment

I compared text-only editing with global and masked IP-Adapter conditioning. The two comparisons below use the same products and seeds across four held-out requests. Switch metrics to see how the answer depends on what counts as a successful edit.

<div class="experiment" data-comparison>
  <div class="switches" role="group" aria-label="Metric" hidden>
    <button type="button" aria-pressed="true">Background color</button>
    <button type="button" aria-pressed="false">Subject similarity</button>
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

## What changed?

On these requests, global conditioning improved mean reference similarity from 0.562 to 0.589 while background color coverage fell from 22.7% to 12.4%. These averages leave open whether the same individual edits drove both changes.

[Read the research note on measuring subject preservation](/notes/subject-consistency/)
