---
layout: archive
permalink: /
title: "Zhixiong (Xavier) Zhang"
description: "Zhixiong (Xavier) Zhang is a computer science undergraduate at BNBU studying one-step image editing and sparse feature matching."
custom_heading: true
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

<div class="introduction">
  <h1>Zhixiong <span>(Xavier)</span> Zhang</h1>
  <p>I’m a computer science undergraduate at <a href="https://www.bnbu.edu.cn/">Beijing Normal-Hong Kong Baptist University</a>. I work with <a href="https://wtchengcv.github.io/">Wentao Cheng</a> on <a href="{{ '/research/image-editing/' | relative_url }}"><strong>one-step image editing</strong></a>. I study how to make a requested change while preserving the rest of the scene.</p>
  <nav class="intro-actions" aria-label="Profile links">
    <a href="mailto:{{ site.author.email }}"><i class="fa-solid fa-envelope" aria-hidden="true"></i>Email</a>
    <a href="https://github.com/{{ site.author.github }}"><i class="fa-brands fa-github" aria-hidden="true"></i>GitHub</a>
    <a href="{{ '/files/zhixiong-zhang-cv.pdf' | relative_url }}" download><i class="fa-solid fa-download" aria-hidden="true"></i>Download CV (PDF)</a>
  </nav>
</div>

<section class="block" aria-labelledby="publications">
  <h2 class="section-heading" id="publications">Publications</h2>
  {% for paper in site.publications reversed %}
    {% include paper-row.html paper=paper level=3 %}
  {% endfor %}
</section>

<section class="block" id="research" aria-labelledby="research-title">
  <div class="section-line">
    <h2 id="research-title">Current research</h2>
    <a href="{{ '/research/image-editing/' | relative_url }}">Full study <span aria-hidden="true">→</span></a>
  </div>
  <div class="research-overview">
    {% include image-edits.html %}
    <div class="study-copy">
      <h3>One-step image editing</h3>
      <p>Even reconstructing an image can alter its background. I tested whether subtracting this drift during editing helps preserve details outside the target region.</p>
      <p>On SD-Turbo and SwiftBrush v2, this improved average background similarity for the 556 edits with background pixels. Across all 700 PIE-Bench requests, average alignment with the prompt fell slightly.</p>
      <div class="resource-links">
        <a href="{{ '/research/image-editing/#benchmark' | relative_url }}">Compare results</a>
        <a href="{{ '/research/image-editing/#analysis' | relative_url }}">Data &amp; code</a>
      </div>
    </div>
  </div>
</section>

<section class="block" id="writing" aria-labelledby="notes-title">
  <div class="section-line">
    <h2 id="notes-title">Research notes</h2>
    <a href="{{ '/notes/' | relative_url }}">All notes <span aria-hidden="true">→</span></a>
  </div>
  {% assign pose_note = site.pages | where: 'url', '/notes/pose-control/' | first %}
  <article class="pose-highlight">
    {% include pose-comparison.html outputs_only=true %}
    <div class="note-copy">
      <div class="note-meta"><time datetime="{{ pose_note.experiment_date }}">{{ pose_note.experiment_date | date: "%b %Y" }}</time><span>{{ pose_note.topic }}</span></div>
      <h3><a href="{{ pose_note.url | relative_url }}">{{ pose_note.title }}</a></h3>
      <p>I asked the editor to make the horse graze. Changing the update direction removed the extra head, but the horse still held its head high. Neither edit followed the instruction.</p>
    </div>
  </article>
  {% include notes-list.html compact=true omit=pose_note.url limit=2 %}
</section>

<section class="block" id="projects" aria-labelledby="projects-title">
  <div class="section-line">
    <h2 id="projects-title">Selected projects</h2>
    <a href="{{ '/projects/' | relative_url }}">All projects <span aria-hidden="true">→</span></a>
  </div>
  {% include featured-projects.html limit=2 %}
</section>

<section class="block" id="education">
  <h2 class="section-heading">Education</h2>
  <div class="education-row">
    <a href="https://www.bnbu.edu.cn/" aria-label="BNBU website"><img src="{{ '/images/bnbu.svg' | relative_url }}" alt="Beijing Normal-Hong Kong Baptist University" width="289" height="74"></a>
    <div>
      <p class="degree"><strong>B.S. in Computer Science and Technology</strong><span>2024–2028 (expected)</span></p>
      <p>Full tuition scholarship for three consecutive years (2024–2027).</p>
    </div>
  </div>
</section>

<section class="block" id="honors">
  <h2 class="section-heading">Honors &amp; awards</h2>
  {% include honors.html %}
</section>
