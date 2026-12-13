---
title: "Subject Consistency in Personalized Generation and Local Editing"
project_group: "Image Editing and Restoration"
project_order: 2
featured: 1
redirect_from: /notes/subject-consistency/
description: "Testing whether IP-Adapter preserves the product and still delivers the requested background."
---

I wanted to change the background of a product photo while keeping the product recognizable. A high similarity score could also reward an editor for leaving the original background intact. I measured how much of the background took on the requested color as a second check.

## Experiment

I tested text-only editing, global IP-Adapter conditioning and masked IP-Adapter conditioning. The plots compare the first two settings on four held-out requests. I kept the product and random seed fixed within each pair.

<div class="experiment" data-comparison>
  <div class="switches" role="group" aria-label="Metric" hidden>
    <button type="button" aria-pressed="true">Reference similarity</button>
    <button type="button" aria-pressed="false">Background color</button>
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

Mean reference similarity rose from **0.562 to 0.589**, while target color coverage fell from **22.7% to 12.4%**. The averages leave open whether the same individual edits drove both changes.

In a [separate background editing experiment](/projects/product-background-editing/), I tested what happens when the product itself defines the region to preserve.
