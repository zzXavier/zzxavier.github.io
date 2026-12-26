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
    <p class="cv-advisor">With <a href="https://wtchengcv.github.io/">Wentao Cheng</a> at BNBU</p>
    <ul class="cv-points">
      <li>Compared intermediate and final ChordEdit outputs to investigate when unwanted objects first appear. Local changes that were easy to spot in hindsight proved unreliable as predictors.</li>
      <li>Analyzed <a href="{{ '/research/image-editing/#benchmark' | relative_url }}">700 PIE-Bench requests</a> on SD-Turbo and SwiftBrush v2. With edit size held fixed, drift correction reduced background LPIPS by 11.4% and 17.6%, respectively, but lowered PSNR on the 556 eligible edits.</li>
      <li>Chose object replacement for a <a href="{{ '/notes/replacement-transfer/' | relative_url }}">LoRA transfer test</a> and checked the regional loss and evaluation criteria. An AI assistant scored the outputs. Requiring both seeds to pass gave 14/16 on training images and 0/24 on new images.</li>
    </ul>
  </div>
  <div class="cv-entry">
    <div class="cv-row">
      <h3><a href="{{ '/publication/mfilter-accv-2026/' | relative_url }}">Sparse feature matching</a></h3>
      <span>Oct 2025 – Jun 2026</span>
    </div>
    <p>Designed and implemented an early scoring head for MFilter. Helped decide to drop it after comparing cost and accuracy. Ran the ScanNet and HPatches evaluations and wrote the paper.</p>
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
  <h2 id="projects">Other studies</h2>
  <div class="cv-entry">
    <h3><a href="{{ '/projects/subject-consistent-image-editing/' | relative_url }}">Subject consistency in image editing</a></h3>
    <p>Compared three IP-Adapter settings on four held-out edits. Only one edit showed both higher reference similarity and lower target color coverage with global conditioning. It accounted for most of the change in both averages.</p>
  </div>
  <div class="cv-entry">
    <h3><a href="{{ '/projects/reliability-aware-planar-localization/' | relative_url }}">Reliability in planar localization</a></h3>
    <p>Tested rejection rules on 385 held-out HPatches pairs. The inlier-fraction rule and a combined rule each kept 355 correct XFeat estimates. The combined rule also kept one extra error (29 versus 28).</p>
  </div>
</section>

<section aria-labelledby="honors">
  <h2 id="honors">Selected honors</h2>
  <ul class="honors">
    <li><time datetime="2026">2026</time><span><strong>National Second Prize</strong> · 17th Lanqiao Cup, C++ Group</span></li>
    <li><time datetime="2024">2024</time><span>Third Prize · Guangdong Collegiate Programming Contest (GDCPC)</span></li>
  </ul>
</section>

<section aria-labelledby="skills">
  <h2 id="skills">Technical skills</h2>
  <p><strong>Vision and deep learning</strong> · PyTorch, Diffusers, OpenCV, LoRA, ComfyUI</p>
  <p><strong>Programming and data</strong> · Python, C++, NumPy, pandas, scikit-learn</p>
</section>
