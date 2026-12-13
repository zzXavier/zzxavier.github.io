---
layout: archive
title: "CV"
permalink: /cv/
author_profile: true
custom_heading: true
redirect_from:
  - /resume
---

<div class="cv-title">
  <h1>{{ site.name }}</h1>
  <div class="cv-options">
    <a href="{{ '/files/zhixiong-zhang-cv.pdf' | relative_url }}" download><i class="fa-solid fa-download" aria-hidden="true"></i> One-page PDF</a>
    <button id="print-cv" type="button"><i class="fa-solid fa-print" aria-hidden="true"></i> Print</button>
  </div>
</div>
<p class="cv-contacts"><a href="mailto:{{ site.author.email }}">{{ site.author.email }}</a> · <a href="https://github.com/{{ site.author.github }}">github.com/{{ site.author.github }}</a> · <a href="{{ '/' | relative_url }}">zzxavier.github.io</a></p>

## Education

**Beijing Normal-Hong Kong Baptist University (BNBU)**<br>
B.S. in Computer Science and Technology, 2024–2028 (expected)<br>
Full scholarship for three consecutive years (RMB 300,000 in total)

## Research experience

**[One-step image editing](/research/image-editing/)** · Ongoing<br>
I study how to preserve a subject’s identity in a single editing step with [Wentao Cheng](https://wtchengcv.github.io/) at BNBU.

**[MFilter: Pair-Conditioned Keypoint Matchability for Lightweight Sparse Matching](/publication/mfilter-accv-2026/)**<br>
ACCV 2026 · Co-first author · [Paper](https://arxiv.org/abs/2611.37076)<br>
Xinpeng Zhu†, **Zhixiong Zhang†**, Wentao Cheng († equal contribution)<br>
We reranked sparse XFeat matches using both images. At 90% retention on MegaDepth1500, mean pose AUC rose from 55.58% with descriptor similarity to 56.65% with MFilter.

## Selected projects

**[Subject consistency in image editing](/projects/subject-consistent-image-editing/)**<br>
I tested IP-Adapter on four held-out edits. Global conditioning increased reference similarity from 0.562 to 0.589 but reduced target background color coverage from 22.7% to 12.4%.

**[Few-step diffusion distillation](/projects/few-step-diffusion-distillation/)**<br>
At 256 pixels on a laptop RTX 4060, I measured median latencies of 0.655 s for a four-step adapter and 2.774 s for a 20-step teacher. The adapter failed to render a bicycle on one prompt.

**[A replayable image editing agent](/projects/replayable-image-editing-agent/)**<br>
I logged 18 ComfyUI workflows to compare fixed and feedback policies. Both recovered from two injected rendering errors, but neither satisfied both editing criteria on the two normal requests.

**[PokeBattle Insight](/projects/pokebattle/)**<br>
I built a data pipeline and a FastAPI dashboard for battle statistics, using random forests for classification and K-means for clustering.

## Honors & awards

{% include honors.html %}

## Technical skills

**Languages and data** · Python, C++, Java, MySQL, pandas, NumPy<br>
**Modeling and development** · scikit-learn, ComfyUI, FastAPI, React, SQLite
