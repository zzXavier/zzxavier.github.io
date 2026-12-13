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
  <p>I’m a computer science undergraduate at Beijing Normal-Hong Kong Baptist University (BNBU). I work on <strong>one-step image editing</strong> with <a href="https://wtchengcv.github.io/">Wentao Cheng</a>.</p>
  <p>I’m a co-first author of <a href="{{ '/publication/mfilter-accv-2026/' | relative_url }}">MFilter</a> (ACCV 2026). We study how to find reliable matches between two views of a scene.</p>
</div>

<section class="block">
  <h2 class="section-heading">Selected publication</h2>
  {% assign paper = site.publications | first %}
  {% include paper-row.html paper=paper level=3 %}
</section>

<section class="block">
  <div class="section-line">
    <h2>Selected research projects</h2>
    <a href="{{ '/projects/' | relative_url }}">All projects <span aria-hidden="true">→</span></a>
  </div>
  {% include featured-projects.html %}
</section>

<section class="block">
  <h2 class="section-heading">Education</h2>
  <p class="degree"><strong>BNBU</strong> · B.S. in Computer Science and Technology <span>2024–2028 (expected)</span></p>
  <p>I received a full scholarship for three consecutive years (RMB 300,000 in total).</p>
</section>

<section class="block">
  <h2 class="section-heading">Honors &amp; awards</h2>
  {% include honors.html %}
</section>
