---
layout: single
title: "A LoRA trained on 16 images failed on all 24 new ones"
permalink: /notes/replacement-transfer/
author_profile: true
description: "Normalizing the loss raised the training pass count from 11/16 to 14/16. An AI assistant found no passing edits on the 24 new images, even when each seed was scored separately."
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

I chose LoRA to test whether the editor could learn to replace one object without damaging its surroundings. I checked the training setup an AI assistant suggested and tried it on 16 image pairs.

After 8,000 updates, the adapter trained with normalized loss passed on **14 of 16 training images**. It failed on all 24 new development images, including the two the untrained editor got right.

An AI assistant scored the images for this internal development check. Each output had to show the target object, remove the old structure, preserve plausible shape and contact, and avoid severe damage elsewhere. Both seeds (42 and 123) had to pass for a source image to count. There was no independent human review.

{% include transfer-grid.html %}

## Was the two-seed rule too strict?

The normalized adapter produced 48 outputs for the 24 new images. Only four showed the requested object. For 23 of the 24 images, at least one seed caused severe damage outside the intended edit. **Even scoring the 48 outputs individually, none passed all four checks.**

## What normalization changed

Both rank-16 adapters used the same two-pass SD-Turbo editor, initial weights and sequence of 32,000 training draws. Each training image appeared between 1,857 and 2,069 times.

The original loss added two mean absolute errors in latent space. The edited region was compared with the target and the preserved region with the source. The second term had weight *r*, the ratio of preserved area to edited area. A small edit could give that image a very large weight.

Dividing the whole loss by *1 + r* kept the relative weights within an image while reducing the influence of those small edits. In the last 2,000 updates, gradient clipping went from 1,919 steps to zero. The gradients were easier to manage, but the adapter still struggled to form the new object.

<details class="note-method">
  <summary>Which images and runs count here?</summary>
  <p>The 16 training pairs and 24 development images came from an internal split of MagicBrush training data. Editing sessions and image hashes were separated, with an additional check for near duplicates. The 24 images were outside the official test set.</p>
  <p>The comparison covers one training run per loss, matched for initialization and data. The two seeds varied evaluation noise. A separate training repeat was incomplete.</p>
</details>
