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

Two windows on the same building can look almost identical. When a camera moves, how can we tell which window we are seeing again? MFilter uses clues from both images to rank the matches that a sparse matcher has already found.

{% include match-viewer.html %}

The lines connect candidate matches. Each example in [Figure 3](https://arxiv.org/html/2611.37076v1#S4.F3) shows the original XFeat matches and the subset that MFilter keeps. The inlier ratio measures the share of matches that pass a geometric check.

## How MFilter works

We score each endpoint of a candidate match with the same small network. We combine those scores with descriptor similarity, then pass the highest-ranked matches to the camera pose estimator. The feature extractor, initial matches and geometric solver stay fixed throughout the comparison.

<figure class="paper-figure">
  <a href="{{ '/images/mfilter-method.png' | relative_url }}"><img src="{{ '/images/mfilter-method.png' | relative_url }}" alt="A shared network scores both ends of each XFeat match. The scores and descriptor similarity determine which candidates to retain." width="2721" height="1002"></a>
  <figcaption><a href="https://arxiv.org/html/2611.37076v1#S3.F1">Figure 1</a> · A shared network evaluates both endpoints of each match. Select the diagram to enlarge it.</figcaption>
</figure>

## Does the ranking improve camera pose?

On MegaDepth1500, we compared different ways to rank the same XFeat matches. At the same target retention of 90%, MFilter improved mean pose AUC by **1.07 percentage points** over descriptor similarity. A simple margin score ranked slightly higher.

<table class="mv-results" aria-label="XFeat ranking methods on MegaDepth1500">
  <thead>
    <tr><th scope="col">Ranking method</th><th scope="col">Target retention</th><th scope="col">Mean pose AUC</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">All XFeat matches</th><td>100%</td><td>55.62%</td></tr>
    <tr><th scope="row">Descriptor similarity</th><td>90%</td><td>55.58%</td></tr>
    <tr class="mv-ours"><th scope="row">MFilter</th><td>90%</td><td>56.65%</td></tr>
    <tr><th scope="row">Margin</th><td>90%</td><td>56.84%</td></tr>
  </tbody>
</table>

The mean covers pose error thresholds of 5°, 10° and 20°. We keep at least 100 matches when available and all matches for smaller sets.

## Where the gains stop

A cleaner set of matches can still give a worse pose estimate. With ALIKED, MFilter increased the inlier ratio by 0.18 percentage points over descriptor similarity while mean pose AUC fell by 0.27 points. The inlier ratio alone tells us little about how the matches are distributed across a scene.

[Read the research note on why these scores can diverge](/notes/matching-and-pose/)

Figures and results from [Zhu, Zhang and Cheng, MFilter (ACCV 2026)](https://arxiv.org/abs/2611.37076). Tables 3 and 4 report the controlled comparison and the strongest low-cost alternatives.
