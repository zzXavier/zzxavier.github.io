---
title: "Few-Step Distillation and Inference Cost"
project_group: "Image Generation and Evaluation"
project_order: 3
featured: 2
redirect_from: /notes/missing-bicycle/
description: "I measured end-to-end latency and checked prompt fidelity for a four-step adapter and a 20-step Stable Diffusion teacher on a laptop RTX 4060."
---

I trained a diffusion adapter to generate images in fewer steps on a laptop GPU. I measured end-to-end latency, peak memory use and image quality across three step counts using a Stable Diffusion teacher, a public consistency adapter and my local adapter.

## Experiment

I timed generation at 256 pixels on a laptop RTX 4060. The bars replay the median time per image for two configurations at real speed.

<div class="experiment timing-demo" data-timings>
  {% include experiment-chart.html project=page %}
  <div class="timing-control" hidden>
    <button type="button" class="replay"><i class="fa-solid fa-play" aria-hidden="true"></i> Replay timings</button>
    <span role="status">Measured medians · 1× speed</span>
  </div>
</div>

The four-step adapter took **0.655 seconds** per image at the median, compared with **2.774 seconds** for the 20-step teacher. Both the adapter and the step count changed, so the 2.119-second difference measures their combined effect.

## The missing bicycle

One prompt called for a bicycle. The four-step adapter finished the render but left the bicycle out of the image. The latency figures measure one render. Estimating the time to get an acceptable image would also require counting retries.
