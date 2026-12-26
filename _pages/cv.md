---
layout: archive
title: "CV"
permalink: /cv/
author_profile: true
custom_heading: true
description: "Zhixiong Zhang’s academic CV. Research in one-step image editing, feature matching and generative vision at BNBU."
redirect_from:
  - /resume
---

<div class="cv-title">
  <h1>Zhixiong <em>(Xavier)</em> Zhang</h1>
  <div class="cv-options">
    <a href="{{ '/files/zhixiong-zhang-cv.pdf' | relative_url }}" download><i class="fa-solid fa-download" aria-hidden="true"></i>Download CV (PDF)</a>
    <button id="print-cv" type="button"><i class="fa-solid fa-print" aria-hidden="true"></i>Print</button>
  </div>
</div>
<p class="cv-contacts">
  <a href="mailto:{{ site.author.email }}">{{ site.author.email }}</a>
  <a href="{{ '/' | relative_url }}">zzxavier.github.io</a>
  <span>{{ site.author.location }}</span>
</p>

<section aria-labelledby="education">
  <h2 id="education">Education</h2>
  <div class="cv-row">
    <h3>Beijing Normal-Hong Kong Baptist University (BNBU)</h3>
    <span>2024 – 2028 (expected)</span>
  </div>
  <p>B.S. in Computer Science and Technology</p>
  <p class="cv-scholarship">Full tuition scholarship for three consecutive academic years (RMB 300,000 in total)</p>
</section>

<section aria-labelledby="research-experience">
  <h2 id="research-experience">Research experience</h2>
  <div class="cv-entry">
    <div class="cv-row">
      <h3><a href="{{ '/research/image-editing/' | relative_url }}">One-step image editing</a></h3>
      <span>Jun 2026 – present</span>
    </div>
    <p>Working with <a href="https://wtchengcv.github.io/">Wentao Cheng</a> at BNBU, I evaluated ChordEdit on 700 PIE-Bench requests with SD-Turbo and SwiftBrush v2. Correcting drift reduced mean background LPIPS by 37.3% and 47.3%, respectively, on 556 eligible edits. Mean text alignment fell slightly across all 700 requests.</p>
  </div>
  <div class="cv-entry">
    <div class="cv-row">
      <h3><a href="{{ '/publication/mfilter-accv-2026/' | relative_url }}">Sparse feature matching</a></h3>
      <span>Oct 2025 – Jun 2026</span>
    </div>
    <p>I designed and implemented an early scoring head for MFilter, compared its cost and accuracy, and evaluated how the filter transferred to ScanNet and HPatches.</p>
  </div>
</section>

<section aria-labelledby="publication" class="cv-paper">
  <h2 id="publication">Publication</h2>
  {% assign paper = site.publications | where: 'short_name', 'MFilter' | first %}
  <h3><a href="{{ paper.url | relative_url }}">{{ paper.title }}</a></h3>
  {% include paper-authors.html %}
  <div class="cv-venue">{{ paper.venue }} <a href="{{ paper.arxiv }}">arXiv 2611.37076</a></div>
</section>

<section aria-labelledby="projects">
  <h2 id="projects">Selected projects</h2>
  <div class="cv-entry">
    <h3><a href="{{ '/projects/subject-consistent-image-editing/' | relative_url }}">Subject consistency in image editing</a></h3>
    <p>I compared three ways to edit product photos. Across four held-out edits, global IP-Adapter conditioning raised mean reference similarity from 0.562 to 0.589 but reduced target color coverage from 22.7% to 12.4%.</p>
  </div>
  <div class="cv-entry">
    <h3><a href="{{ '/projects/few-step-diffusion-distillation/' | relative_url }}">Few-step diffusion distillation</a></h3>
    <p>I trained a LoRA adapter and timed six requests per setting on a laptop RTX 4060 at 256 × 256. Median latency was 0.655 s with my four-step adapter, 0.576 s with four-step DDIM and 2.774 s with 20-step DDIM.</p>
  </div>
  <div class="cv-entry">
    <h3><a href="{{ '/projects/replayable-image-editing-agent/' | relative_url }}">A replayable image editing agent</a></h3>
    <p>I logged 18 ComfyUI workflows to compare fixed and feedback policies. Both recovered from two injected rendering errors. Neither met both editing criteria on the two ordinary requests.</p>
  </div>
  <div class="cv-entry">
    <h3><a href="{{ '/projects/reliability-aware-planar-localization/' | relative_url }}">Reliability in planar localization</a></h3>
    <p>I evaluated XFeat and ORB on 385 held-out HPatches pairs. The combined rule accepted 384 XFeat estimates, including 29 with a mean corner error above five pixels.</p>
  </div>
</section>

<section aria-labelledby="honors">
  <h2 id="honors">Honors &amp; awards</h2>
  {% include honors.html %}
</section>

<section aria-labelledby="skills">
  <h2 id="skills">Technical skills</h2>
  <p><strong>Vision and deep learning</strong> · PyTorch, Diffusers, OpenCV, LoRA, ComfyUI</p>
  <p><strong>Programming and data</strong> · Python, C++, NumPy, pandas, scikit-learn</p>
</section>
