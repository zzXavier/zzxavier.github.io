---
title: "Few-Step Distillation and Inference Cost"
project_group: "Image Generation and Evaluation"
project_order: 3
featured: 2
description: "A four-step adapter, a 20-step teacher and a bicycle that went missing."
---

I measured end-to-end latency, peak memory use and image quality across three step counts with a Stable Diffusion teacher, a public consistency adapter and a locally trained adapter.

## Experiment

How much time did four-step sampling save on my laptop? The chart compares two measured medians. Replay the bars to see how long each run took.

<div class="experiment timing-demo" data-timings>
  {% include experiment-chart.html project=page %}
  <div class="timing-control" hidden>
    <button type="button" class="replay"><i class="fa-solid fa-play" aria-hidden="true"></i> Replay timings</button>
    <span role="status">Measured medians · 1× speed</span>
  </div>
</div>

The four-step local adapter took 0.655 seconds per image, down from 2.774 seconds for the 20-step teacher. That saved 2.119 seconds at the median on a laptop RTX 4060 at 256 pixels. This comparison changes both the adapter and the step count.

## The missing bicycle

On one prompt, the local adapter left out the bicycle. A timing benchmark would count that image as a completed run. For someone who asked for a bicycle, it would mean trying again.

[Read the research note on speed and missing objects](/notes/missing-bicycle/)
