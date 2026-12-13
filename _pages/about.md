---
layout: archive
permalink: /
title: "Zhixiong (Xavier) Zhang"
description: "Computer science undergraduate at BNBU working on one-step image editing and sparse feature matching. Co-first author of MFilter, accepted to ACCV 2026."
custom_heading: true
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

<div class="introduction">
  <h1>Zhixiong <span>(Xavier)</span> Zhang</h1>
  <p>I’m a computer science undergraduate at <a href="#education">Beijing Normal-Hong Kong Baptist University</a>. With <a href="https://wtchengcv.github.io/">Wentao Cheng</a>, I study how to <a href="{{ '/research/image-editing/' | relative_url }}"><strong>edit an image in one step</strong></a> while preserving details outside the edit.</p>
  <p>I’m a <strong>co-first author</strong> of <a href="#mfilter"><strong>MFilter (ACCV 2026)</strong></a>, which ranks feature matches between images.</p>
  <nav class="intro-actions" aria-label="Profile links">
    <a href="{{ '/files/zhixiong-zhang-cv.pdf' | relative_url }}" download><i class="fa-solid fa-download" aria-hidden="true"></i> CV <span>(PDF)</span></a>
    <a href="https://github.com/{{ site.author.github }}"><i class="fa-brands fa-github" aria-hidden="true"></i> GitHub</a>
    <a href="mailto:{{ site.author.email }}"><i class="fa-solid fa-envelope" aria-hidden="true"></i> Email</a>
    <a href="#mfilter">Publications <i class="fa-solid fa-arrow-down" aria-hidden="true"></i></a>
  </nav>
</div>

{% include image-edits.html %}

<section class="block featured-paper" aria-labelledby="mfilter">
  <div class="section-line">
    <h2 id="mfilter">Selected publication</h2>
    <a href="{{ '/publication/mfilter-accv-2026/' | relative_url }}">Project page <span aria-hidden="true">→</span></a>
  </div>
  {% assign paper = site.publications | first %}
  <article class="paper-row">
    <div class="paper-copy">
      <p class="venue"><strong>ACCV 2026</strong><span>Co-first author</span></p>
      <h3><a href="{{ paper.url | relative_url }}">{{ paper.title }}</a></h3>
      {% include paper-authors.html %}
      <p class="result-line">On MegaDepth1500, MFilter raised mean pose AUC from 55.58% to 56.65% over descriptor similarity at the same 90% target retention of XFeat matches.</p>
      {% include paper-links.html paper=paper %}
    </div>
    {% include match-viewer.html compact=true %}
  </article>
</section>

<section class="block" id="research">
  <div class="section-line">
    <h2>Selected projects</h2>
    <a href="{{ '/projects/' | relative_url }}">All projects <span aria-hidden="true">→</span></a>
  </div>
  {% include featured-projects.html %}
</section>

<section class="block news" aria-labelledby="news">
  <h2 class="section-heading" id="news">News</h2>
  <ul class="updates">
    <li><time datetime="2026-12-16">16 Dec 2026</time><span>MFilter is scheduled for the <a href="https://accv2026.org/conference-program/">ACCV 2026 poster session</a> as <strong>P1-56</strong>.</span></li>
  </ul>
</section>

<section class="block" id="education">
  <h2 class="section-heading">Education</h2>
  <div class="education-row">
    <a href="https://www.bnbu.edu.cn/" aria-label="BNBU website"><img src="{{ '/images/bnbu.svg' | relative_url }}" alt="Beijing Normal-Hong Kong Baptist University" width="289" height="74"></a>
    <div>
      <p class="degree"><strong>B.S. in Computer Science and Technology</strong><span>2024–2028 (expected)</span></p>
      <p>I received a <strong>full scholarship for three consecutive years</strong> (RMB 300,000 in total).</p>
    </div>
  </div>
</section>

<section class="block" id="honors">
  <h2 class="section-heading">Honors &amp; awards</h2>
  {% include honors.html %}
</section>

<section class="block" id="writing">
  <div class="section-line">
    <h2>Research notes</h2>
    <a href="{{ '/notes/' | relative_url }}">All notes <span aria-hidden="true">→</span></a>
  </div>
  {% include notes-list.html compact=true %}
</section>
