---
layout: single
title: "Testing how a 16-image LoRA transfers to new subjects"
permalink: /notes/replacement-transfer/
author_profile: true
description: "Normalizing the loss raised the training pass count from 11/16 to 14/16. Both adapters scored 0/24 on new images under a two-seed, AI-assisted review."
research_note: true
related_note: /notes/pose-control/
experiment_date: "2026-10-10"
topic: "Object replacement"
results:
  - label: "Before training"
    train: "0000100000100000"
    development: "000000000000000010000010"
  - label: "Original loss"
    train: "1100110011111110"
    development: "000000000000000000000000"
  - label: "Normalized loss"
    train: "1101110111111111"
    development: "000000000000000000000000"
---

After 8,000 updates, the rank-16 LoRA trained with normalized loss passed on **14/16 training images and 0/24 new development images**. The 24 new images yielded 48 outputs for this adapter, two per image. None passed even when scored individually.

An AI-assisted visual review checked each output for the requested object, removal of the old structure, plausible shape and contact, and no severe damage elsewhere. A source image passed only if **both seeds (42 and 123)** met all four criteria.

{% include transfer-grid.html %}

## One change to the loss

I trained two adapters for the same two-pass SD-Turbo editor. Both started from identical weights and saw the same sequence of 32,000 image and noise draws. Each training image appeared between 1,857 and 2,069 times.

The original loss added two mean absolute errors in latent space. The edited region was compared with the target. The preserved region was compared with the source, weighted by the ratio of preserved to edited pixels, *r*. For the second adapter I divided the whole loss by *1 + r*. This kept the relative weights within each image fixed while reducing the influence of examples with small edits.

In the last 2,000 updates, gradient clipping occurred **1,919 times** with the original loss and **zero times** with the normalized loss. Neither adapter passed on a new image.

## Where transfer broke down

On new images, the normalized adapter formed the target object in only 4 of 48 outputs. On 23 of the 24 images, at least one seed severely damaged content that should have stayed intact. Even relaxing the requirement that both seeds pass would leave the score at zero.

<details class="note-method">
  <summary>Data split and training runs</summary>
  <p>I used a fixed internal split of MagicBrush training data. I separated editing sessions and image hashes, then screened for near duplicates. The 24 development images were separate from the official test set.</p>
  <p>I completed one matched training run per loss. The two seeds vary the evaluation noise. The independent training repeat was incomplete.</p>
</details>
