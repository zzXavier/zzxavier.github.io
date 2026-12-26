---
title: "Few-Step Distillation and Inference Cost"
project_group: "Image Generation and Evaluation"
project_order: 3
featured: 2
redirect_from: /notes/missing-bicycle/
description: "A four-step LoRA, a matched four-step DDIM baseline and a 20-step teacher on a laptop GPU."
---

My four-step adapter finished a render 2.119 seconds faster than the 20-step teacher at the median. How much of that difference could I get simply by taking fewer steps?

## Experiment

I trained a rank-two LoRA for 32 updates on Stable Diffusion 1.5. I also ran DDIM without the adapter at both four and 20 steps. Each setting used the same three held-out prompts and two noise seeds (3 and 13), with guidance fixed at 1.0.

<div class="experiment timing-demo" data-timings>
  {% include experiment-chart.html project=page %}
  <div class="timing-control" hidden>
    <button type="button" class="replay"><i class="fa-solid fa-play" aria-hidden="true"></i> Replay timings</button>
    <span role="status">Measured medians · 1× speed</span>
  </div>
</div>

After an untimed warm-up, I timed prompt encoding, denoising and decoding with GPU synchronization. The measurements exclude file writes. The replay uses recorded times.

At four steps, **DDIM took 0.576 s and my adapter took 0.655 s**. DDIM also had lower mean pixel error against the 20-step teacher (MSE 0.0799 versus 0.1263). This measures agreement with the teacher. It cannot tell us whether either image followed the prompt.

## The missing bicycle

<figure class="experiment-figure">
  <a href="{{ '/images/experiments/bicycle-512.png' | relative_url }}"><img src="{{ '/images/experiments/bicycle-512.png' | relative_url }}" alt="A yellow bicycle by a brick wall in the teacher and public adapter outputs. The locally trained adapter produced a blurred field." width="768" height="280"></a>
  <figcaption>Separate 512 × 512 example. From left to right, the 20-step teacher (guidance 7.5), my four-step adapter and a public four-step LCM-LoRA (both 1.0). The timing experiment above used 256 × 256 throughout.</figcaption>
</figure>

The prompt asked for a yellow bicycle beside a brick wall. The teacher and the public adapter rendered one. My adapter missed it. Since guidance also differed, this example illustrates a failure without isolating its cause. Measuring time to an acceptable result would require counting retries.
