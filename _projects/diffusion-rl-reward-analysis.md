---
title: "Reinforcement Learning for Image Generation"
project_group: "Image Generation and Evaluation"
project_order: 6
description: "On three held-out prompts, the frozen model with best-of-four reranking earned a higher mean preference reward than either trained DDPO policy."
---

I implemented a reinforcement learning loop for image generation and examined how training rewards compared with independent evaluations and sample diversity.

## Experiment

The experiments compare a frozen base, best-of-four reranking and two DDPO policies. On three held-out prompts, reranking had the highest mean preference reward. I also measured how much of each image matched the requested color and how much the candidates varied.
