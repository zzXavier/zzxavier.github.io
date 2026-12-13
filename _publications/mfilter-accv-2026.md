---
title: "MFilter: Pair-Conditioned Keypoint Matchability for Lightweight Sparse Matching"
collection: publications
category: conferences
permalink: /publication/mfilter-accv-2026/
excerpt: "MFilter uses both images to rank the matches a sparse matcher has already found. It changes which matches reach the pose estimator while keeping the feature extractor and matcher fixed."
venue: "Asian Conference on Computer Vision (ACCV 2026)"
pub_status: "Accepted"
arxiv: "https://arxiv.org/abs/2611.37076"
pdf: "https://arxiv.org/pdf/2611.37076"
custom_venue: true
---

<p class="venue"><strong>ACCV 2026</strong><span>Co-first author</span></p>

{% include paper-links.html paper=page %}

## Which matches should we keep?

A window can look almost identical to several others on the same building. A high similarity score alone can make the wrong pair look convincing. We use evidence from both images to estimate how reliably each keypoint can be matched, then combine the two estimates with descriptor similarity to rank candidate matches.

<figure class="paper-figure">
  <a href="{{ '/images/mfilter-method.png' | relative_url }}"><img src="{{ '/images/mfilter-method.png' | relative_url }}" alt="A shared network scores both ends of each XFeat match. The scores and descriptor similarity determine which candidates to retain." width="2721" height="1002"></a>
  <figcaption><a href="https://arxiv.org/html/2611.37076v1#S3.F1">Figure 1</a> · MFilter reranks a fixed set of XFeat candidates. Select the figure to enlarge it.</figcaption>
</figure>

## Results on MegaDepth1500

Keeping 90% of the XFeat matches, MFilter achieved a mean pose AUC of **56.65%**, compared with **55.58%** for descriptor similarity alone. A margin-based baseline reached 56.84%. Across feature extractors, a higher inlier ratio did not always improve camera pose estimates.

<figure class="paper-figure" id="matches">
  <a href="{{ '/images/mfilter-pairs.jpg' | relative_url }}"><img src="{{ '/images/mfilter-pairs.jpg' | relative_url }}" alt="Three pairs of images with XFeat matches above and MFilter selections below. The retained matches still cover different parts of each scene." width="3200" height="980"></a>
  <figcaption><a href="https://arxiv.org/html/2611.37076v1#S4.F3">Figure 3</a> · XFeat (top) and MFilter (bottom) on the same three image pairs. On pair 0168 the inlier ratio rose from 52.0% to 57.3%.</figcaption>
</figure>

Figures and results from [Zhu, Zhang and Cheng, MFilter (ACCV 2026)](https://arxiv.org/abs/2611.37076). See Tables 3 and 4 for the matched-count comparison and the strongest low-cost controls.
