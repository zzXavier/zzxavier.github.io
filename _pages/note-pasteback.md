---
layout: single
title: "How pixel blending changes background preservation scores"
permalink: /notes/pixel-pasteback/
author_profile: true
description: "Blending the source back into ten fixed outputs raised the median share of unchanged background pixels from 1.99% to 97.37%. I tested five photos with two seeds each."
research_note: true
related_note: /notes/edge-controls/
exact_match:
  - method: Direct
    percent: 1.99
  - method: RGB blend
    percent: 97.37
experiment_date: "2026-09-28"
topic: "Object removal"
---

Returning the original photo would give **zero background error** while leaving the unwanted object untouched. How far can this score move when the model’s predictions stay fixed?

I changed only the final compositing step for ten object-removal outputs from five photos and two seeds per photo. The median share of background pixels matching the source exactly rose from **{{ page.exact_match[0].percent }}% to {{ page.exact_match[1].percent }}%**.

## A comparison that reuses the same prediction

I ran OSOR-SDXL Phase II on five PIE-Bench development images at 512 × 512, using seeds 123 and 2026. The direct output already blends the predicted background with the source in latent space.

I then used the model’s [optional RGB compositing step](https://github.com/Zhouqm-Git/osor/blob/d5b68e822996d61aae6ba612e5e9b5a14f576879/osor-sdxlinpainting/scripts/inference_enhance.py#L333-L340). At each pixel, the predicted opacity determines how much of the generated image to keep. The rest comes from the original photograph. I reused the stored opacity maps and made no additional model calls.

| Object removed | Direct output | RGB blend |
|:---|---:|---:|
| Airplane | 3.504 / 3.489 | 0.044 / 0.047 |
| Bee | 2.759 / 2.769 | 0.068 / 0.078 |
| Lotus | 2.270 / 2.251 | 0.246 / 0.221 |
| Moon | 4.396 / 4.402 | 0.017 / 0.019 |
| Trees | 7.696 / 7.715 | 2.006 / 2.075 |
| **Median across all ten** | **3.497** | **0.073** |

<p class="table-key">Mean absolute RGB error against the source outside the original binary mask, on a 0–255 scale. Each pair gives seed 123 first and seed 2026 second. Medians use unrounded values.</p>

## Why the trees stood out

At seed 123, the model assigned a mean opacity of 1.01 out of 255 outside the moon mask. The blend restored 99.4% of those pixels exactly. For the trees, the mean opacity was 39.74 out of 255, so more generated content survived outside the mask. Only 63.9% of the pixels matched exactly.

Blending reduced background error in all ten comparisons. That result says little about removal quality. These five scenes have no clean reference showing what lay behind the objects.
