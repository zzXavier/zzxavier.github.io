---
layout: single
title: "How much of a preservation score comes from copying pixels?"
permalink: /notes/pixel-pasteback/
author_profile: true
description: "Blending the original photo back into ten fixed outputs cut median background error from 3.497 to 0.073 without another model call."
research_note: true
experiment_date: "2026-09-28"
topic: "Object removal"
---

I held ten object-removal outputs fixed and changed only the last image-compositing step. The median share of pixels outside the removal mask that matched the original **exactly** rose from **1.99% to 97.37%**.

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

All ten comparisons favored the blend. But simply returning the original photograph would score zero error on this measure and leave every unwanted object in place. I therefore report background preservation separately from object removal. These five scenes have no clean reference showing what lay behind the objects.
