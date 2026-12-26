---
layout: single
title: "The extra head disappeared. The horse still wouldn’t graze."
permalink: /notes/pose-control/
author_profile: true
description: "The two AI reviewers agreed on severe damage in 18/32 edits before reflection and 0/32 afterward. In both sets they agreed on zero successful actions."
research_note: true
related_note: /notes/replacement-transfer/
experiment_date: "2026-12-12"
topic: "Pose editing"
---

The request was to make the horse graze. In the first edit it grew a second head. The second edit looks much better, until you look at the gap between its muzzle and the grass.

<figure class="note-figure">
  {% include pose-comparison.html %}
  <figcaption>Same prompt and noise seed (27195). Only the direction of a correction applied before refinement changed. Click either output to see it with the original padding. Photo by <a href="https://commons.wikimedia.org/wiki/File:Horse_posing_in_the_grass.jpg">Joselodos</a> (<a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>).</figcaption>
</figure>

## Did the horse move?

Grazing required the muzzle to reach the grass. The other request was to rear up, which required both front hooves off the ground and the horse’s weight on its hind legs. Eight photos of horses on grass, two noise seeds per photo and two requests gave **32 edits per condition**.

Two AI assistants separately scored shuffled thumbnails with the condition labels hidden. Both had worked on the project. Each count below requires agreement, and the denominator includes disagreements. These are internal model judgments, without independent human ratings.

| Final image | Original direction | Reflected direction |
|:---|---:|---:|
| Severe structural damage | 18/32 | 0/32 |
| Standing | 1/32 | 30/32 |
| Requested action achieved | 0/32 | 0/32 |

One assistant still flagged damage in one reflected image. What stands out to me is that both assistants saw a standing horse in 30 of the 32 reflected outputs. That was the pose the edit was supposed to change.

## What the reflection held fixed

For each photo and seed, the SD-Turbo editor proposed two changes, one for each action. Both received the same correction derived from the source. The experiment reflected the component of that correction perpendicular to the plane spanned by the two changes. **Before refinement**, each proposal stayed the same distance from the source in latent space, and the two proposals stayed the same distance apart.

Simply halving the correction also brought the joint damage count to zero. In that run only 4/32 were judged standing and 2/32 met the requested pose. Halving changed the distances too, so it answers a different question.

For grazing, I’d next track the distance from the muzzle to the ground alongside [changes in the rest of the scene](/research/image-editing/#benchmark).
