---
layout: single
title: "A background score you can improve after inference"
permalink: /notes/pixel-pasteback/
author_profile: true
description: "The median share of unchanged background pixels rose from 1.99% to 97.37% across ten outputs. The only change was how much of the source photo went back into each image."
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

An object remover could get a perfect background score by returning the original photo. The object would still be there.

The useful control here is to keep the model’s predictions fixed and change only the last step. Five PIE-Bench development photos and two seeds per photo gave ten OSOR-SDXL Phase II outputs at 512 × 512.

The editor already mixes the prediction with the source in latent space. Its [optional RGB blend](https://github.com/Zhouqm-Git/osor/blob/d5b68e822996d61aae6ba612e5e9b5a14f576879/osor-sdxlinpainting/scripts/inference_enhance.py#L333-L340) uses a saved opacity map to decide how much of each generated pixel to keep. The original photo supplies the rest. This comparison required no further model calls.

Across the ten images, the median share of pixels outside the removal mask that matched the source exactly went from **1.99% to 97.37%**. The error fell in every pair. For the moon it almost vanished. For the trees it stayed above two.

| Removal request | Direct output | RGB blend |
|:---|---:|---:|
| Airplane | 3.504 / 3.489 | 0.044 / 0.047 |
| Bee | 2.759 / 2.769 | 0.068 / 0.078 |
| Lotus | 2.270 / 2.251 | 0.246 / 0.221 |
| Moon | 4.396 / 4.402 | 0.017 / 0.019 |
| Trees | 7.696 / 7.715 | 2.006 / 2.075 |
| **Median across all ten** | **3.497** | **0.073** |

<p class="table-key">Mean absolute RGB error outside the original binary mask, on a 0–255 scale. Each cell lists seeds 123 and 2026, in that order. Medians use unrounded values.</p>

## The moon and the trees

For the moon, the mean predicted opacity outside the mask was just 1.01 out of 255 at seed 123. The blend copied back enough of the night sky to match 99.4% of background pixels exactly. For the trees, opacity averaged 39.74 out of 255. Only 63.9% matched exactly.

The original photograph tells me what the sky around the moon looked like. It can’t tell me what should be behind the moon once it’s gone. That part of the edit still needs a separate check.
