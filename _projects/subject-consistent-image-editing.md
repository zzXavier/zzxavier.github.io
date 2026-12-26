---
title: "Subject Consistency in Image Editing"
project_group: "Image Editing"
project_order: 2
featured: 1
redirect_from: /notes/subject-consistency/
description: "A paired comparison of reference similarity and background editing with global and masked IP-Adapter conditioning."
example:
  - { file: source, label: Input, alt: "A shampoo bottle on a white background, viewed from the front." }
  - { file: reference, label: Reference, alt: "The same bottle viewed from the back." }
  - { file: text, label: Text only, alt: "A blue background with an extra tube beside the bottle." }
  - { file: reference-edited, label: Global, alt: "A gray textured background with the bottle partly distorted." }
  - { file: regional, label: Regional, alt: "A blue textured background behind a bottle with a distorted cap." }
---

I asked an editor to give a shampoo bottle a blue background. Adding a reference photo raised the similarity score, but much of the blue disappeared. I checked both outcomes on every edit.

<figure class="experiment-figure">
  <div class="product-examples">
    {% for item in page.example %}
      {% assign photo = '/images/experiments/shampoo-' | append: item.file | append: '.png' | relative_url %}
      <a href="{{ photo }}"><img src="{{ photo }}" alt="{{ item.alt }}" width="384" height="384">{{ item.label }}</a>
    {% endfor %}
  </div>
  <figcaption>Same request and seed. The first two panels show the input and reference views. The last three show my edits with SD 1.5 inpainting. Product images adapted from <a href="https://amazon-berkeley-objects.s3.amazonaws.com/index.html">Amazon Berkeley Objects</a> (B0752GQ94S, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>).</figcaption>
</figure>

## Experiment

I tested two held-out products, each with red and blue background requests. For each request I kept the source, prompt, seed (13), resolution (384 × 384) and 12 denoising steps fixed. I turned off the reference, applied IP-Adapter to the whole image, or restricted reference attention to the foreground.

<div class="experiment" data-comparison>
  <div class="switches" role="group" aria-label="Metric" hidden>
    <button type="button" aria-pressed="true">Reference similarity</button>
    <button type="button" aria-pressed="false">Background color</button>
  </div>
  <div aria-live="polite">
    <div data-result>
      {% include experiment-chart.html project=page %}
      <p>{{ chart.detail }}</p>
    </div>
    <div data-result>
      {% include experiment-chart.html project=page alternate=true %}
      <p>{{ chart.alternate.detail }}</p>
    </div>
  </div>
</div>

## Which edit drove the averages?

Mean reference similarity rose from **0.562 to 0.589** with global conditioning, while the share of editable pixels matching the requested hue fell from **22.7% to 12.4%**. Only the blue shampoo request showed both changes.

<div class="table-scroll" tabindex="0" role="region" aria-label="Changes from text only to global reference conditioning">
  <table class="evidence-table">
    <caption>Global reference minus text only, paired by product and target color</caption>
    <thead><tr><th scope="col">Product · target</th><th scope="col">Change in cosine</th><th scope="col">Coverage change (pp)</th></tr></thead>
    <tbody>
      <tr><th scope="row">Coffee · blue</th><td>−0.0006</td><td>+9.18</td></tr>
      <tr><th scope="row">Coffee · red</th><td>+0.0003</td><td>+17.20</td></tr>
      <tr class="focus-row"><th scope="row">Shampoo · blue</th><td>+0.1250</td><td>−57.16</td></tr>
      <tr><th scope="row">Shampoo · red</th><td>−0.0138</td><td>−10.26</td></tr>
    </tbody>
  </table>
</div>

For the blue shampoo request, target color coverage dropped from 75.3% to 18.2%. Regional conditioning brought it back to 50.3%. The extra tube in the text-only image illustrates another limit of this metric. Color coverage cannot tell us whether the editor preserved the product.

With two products, these results describe individual failures. They do not establish a general trade-off between product identity and prompt following.

[Related note on background preservation]({{ '/notes/pixel-pasteback/' | relative_url }})
