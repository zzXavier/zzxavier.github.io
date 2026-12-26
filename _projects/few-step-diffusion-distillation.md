---
sitemap: false
title: "Timing a four-step adapter"
project_group: "Image Generation and Evaluation"
project_order: 3
redirect_from: /notes/missing-bicycle/
description: "A four-step LoRA, a matched four-step DDIM baseline and a 20-step teacher on a laptop GPU."
---

I trained a rank-two LoRA for 32 updates on Stable Diffusion 1.5. How much time did it save over simply taking fewer DDIM steps?

At 256 × 256 on a laptop RTX 4060, median latency fell from 2.774 s for 20-step DDIM to 0.655 s with the four-step adapter. **Four-step DDIM alone took 0.576 s.** Its mean pixel MSE against the 20-step teacher was 0.0799, compared with 0.1263 for the adapter.

Each setting used three held-out prompts and two seeds (3 and 13) at guidance 1.0. Each of the six timings covered prompt encoding, denoising and decoding after warm-up, with GPU synchronization and no file writes.

## The missing bicycle

<figure class="experiment-figure">
  <a href="{{ '/images/experiments/bicycle-512.png' | relative_url }}"><img src="{{ '/images/experiments/bicycle-512.png' | relative_url }}" alt="A yellow bicycle by a brick wall in the teacher and public adapter outputs. The locally trained adapter produced a blurred field." width="768" height="280"></a>
  <figcaption>Separate 512 × 512 example. From left to right, the 20-step teacher (guidance 7.5), my four-step adapter and a public four-step LCM-LoRA (both 1.0). The timing experiment above used 256 × 256 throughout.</figcaption>
</figure>

The prompt asked for a yellow bicycle beside a brick wall. The teacher and the public adapter rendered one. My adapter missed it. Since guidance also differed, this example illustrates a failure without isolating its cause. Measuring time to an acceptable result would require counting retries.
