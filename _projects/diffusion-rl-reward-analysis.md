---
sitemap: false
title: "Reinforcement Learning for Image Generation"
project_group: "Image Generation and Evaluation"
project_order: 6
description: "On three held-out prompts, the frozen model with best-of-four reranking earned a higher mean preference reward than either trained DDPO policy."
---

I asked Stable Diffusion for a red bicycle on a neutral background. Picking the highest-scoring image out of four increased the share of red pixels from 10.2% to 21.6% compared with taking the first image. Neither showed a recognizable bicycle.

## Experiment

I trained two LoRA adapters for Stable Diffusion 1.5 with denoising diffusion policy optimization (DDPO). Each used 32 trajectories and 16 optimizer updates. Both optimized the same frozen preference score. The second also penalized sharp changes between adjacent pixels.

For each of three held-out prompts, I used four matching seeds per model. The base and both trained policies returned the first candidate. Reranking chose the highest-scoring image from the same four frozen candidates. Only reranking used all four scores to select the output.

<div class="table-scroll" tabindex="0" role="region" aria-label="Image generation results across three prompts">
  <table class="evidence-table">
    <thead>
      <tr><th scope="col">Selection</th><th scope="col">Reward</th><th scope="col">Color share</th><th scope="col">Pixel L1</th></tr>
    </thead>
    <tbody>
      <tr><th scope="row">Frozen, first</th><td>35.646</td><td>8.67%</td><td>0.360</td></tr>
      <tr><th scope="row">Frozen, best of four</th><td>36.372</td><td>12.41%</td><td>0.360</td></tr>
      <tr><th scope="row">DDPO</th><td>35.653</td><td>8.81%</td><td>0.368</td></tr>
      <tr><th scope="row">DDPO + penalty</th><td>35.601</td><td>9.01%</td><td>0.369</td></tr>
    </tbody>
  </table>
</div>

Reward and requested-color share describe the selected image, averaged over prompts. Pixel L1 measures the mean absolute difference between all pairs of candidates on a 0–1 scale. It captures visible variation, including noise.

## What survived retraining?

Reranking earned the highest mean reward in both runs. Both trained policies also produced more pixel variation than the frozen model. Plain DDPO’s small reward advantage over the base reversed on retraining, as did the color ranking of the two adapters. With only three prompts and no human preference test, I could not establish a consistent improvement in instruction following.
