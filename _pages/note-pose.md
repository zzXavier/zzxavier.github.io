---
layout: single
title: "Can cleaner matches give a worse pose?"
permalink: /notes/matching-and-pose/
author_profile: true
description: "On MegaDepth1500, MFilter raised the inlier ratio for ALIKED while mean pose AUC fell. What would explain the split?"
research_note: true
---

One result in our [MFilter paper](https://arxiv.org/abs/2611.37076) makes me pause. With ALIKED features, a larger fraction of the matches passed the geometric check when we ranked them with MFilter. Yet our score for estimating how the camera moved fell slightly.

## What the two scores measure

Given two photographs of a scene, a matcher proposes pairs of points that might show the same physical detail. RANSAC fits a geometric model and counts the pairs that agree with it within a tolerance. Dividing that count by the number of matches we supplied gives the **inlier ratio**.

To evaluate the camera pose, we can compare the estimated motion with the ground truth. We summarize the distribution of pose errors by measuring the area under the cumulative error curve up to 5°, 10° and 20°, then average the three scores. Higher **mean pose AUC** means better performance across those thresholds.

In the cross-backbone experiment, we trained a separate MFilter head for each feature extractor. Within each row, both ranking methods started with the same candidates, kept the same number of matches and used the same solver. These are changes in percentage points relative to ranking by descriptor similarity on MegaDepth1500.

| Extractor | Inlier ratio | Mean pose AUC |
|:---|---:|---:|
| SuperPoint | +0.40 | +1.00 |
| ALIKED | +0.18 | −0.27 |
| DISK | +1.58 | +0.47 |

The biggest gain in inlier ratio came from DISK. The biggest gain in pose AUC came from SuperPoint. For ALIKED, the signs even differ. These are small aggregate differences. We cannot tell from this table how often the two measures moved in opposite directions on the same image pair.

## Where did the matches land?

Imagine that most of the surviving matches sit on one window. A few points on the roofline and across the street might give the solver information that another dozen points on the window cannot. Our [XFeat examples](/publication/mfilter-accv-2026/#matches) make it easy to inspect where the lines fall. We did not measure spatial coverage in the paper, so this explanation remains a hypothesis.

I would start a follow-up with the ALIKED pairs. For each ranking, I would divide both images into grids, count the cells containing inliers and record the pose error. Among pairs where the inlier ratio rose, did the pose error increase more often when coverage shrank? That would tell me whether to test a ranking rule that reserves space for matches away from the busiest cells.
