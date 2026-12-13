---
layout: single
title: "Measuring pose accuracy separately from visual quality"
permalink: /notes/pose-control/
author_profile: true
description: "Changing the direction of a latent update cleared 18 severe artifact flags. All 18 outputs now showed a standing horse, despite requests to rear or graze."
research_note: true
experiment_date: "2026-12-12"
topic: "Pose editing"
---

The instruction was to lower the horse’s muzzle to the grass. One output contains a second, detached head. The other shows a single horse with its head held high. **Both missed the requested pose.**

<figure class="note-figure">
  <div class="note-triptych">
    <div>
      <a class="pose-image" href="{{ '/images/edits/path.jpg' | relative_url }}"><img src="{{ '/images/edits/path.jpg' | relative_url }}" width="960" height="640" alt="A brown horse standing on a grassy path."></a>
      <span>Input photograph</span>
    </div>
    <div>
      <a class="pose-image output" href="{{ '/images/edits/grazing-original-direction.png' | relative_url }}"><img src="{{ '/images/edits/grazing-original-direction.png' | relative_url }}" width="512" height="512" alt="A second horse head appears above the grass to the right of the main horse."></a>
      <span>Original direction</span>
    </div>
    <div>
      <a class="pose-image output" href="{{ '/images/edits/grazing-reflected-direction.png' | relative_url }}"><img src="{{ '/images/edits/grazing-reflected-direction.png' | relative_url }}" width="512" height="512" alt="A single horse stands in a field with its muzzle far above the grass."></a>
      <span>Reflected direction</span>
    </div>
  </div>
  <figcaption>Same prompt and seed (27195). The viewer crops the padding added for inference. Click either output to see the full image. Source photo by <a href="https://commons.wikimedia.org/wiki/File:Horse_posing_in_the_grass.jpg">Joselodos</a> (<a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>).</figcaption>
</figure>

## Holding the size of the edit fixed

I tested an SD-Turbo editor on eight photographs of horses on grass. For each photo and each of two seeds, I requested two actions separately. Rearing required both front hooves off the ground with the horse supported on its hind legs. Grazing required the muzzle to reach the grass.

For each pair of proposed edits, I changed the direction of the source correction added to both. I reflected its component perpendicular to the plane spanned by the two proposed changes. Before refinement, both edits were just as far from the source in latent space as before the reflection. Their distance from each other also stayed fixed. Both conditions used the same refinement and noise.

| Final image judged as | Original | Reflected |
|:---|---:|---:|
| Severe structural damage | 18/32 | 0/32 |
| Standing | 1/32 | 30/32 |
| Requested action achieved | 0/32 | 0/32 |

Two AI-assisted reviews scored shuffled thumbnails with the conditions hidden. The table counts agreement on each outcome. Other poses and disagreements remain in the denominators. One review still flagged damage in one reflected output.

## Following the same 18 images

Every case that both reviews initially flagged as damaged became a standing horse under reflection. The same 32 requests yielded zero strict action successes in either condition. A lower artifact count would have made the change look promising while missing that the editor reverted to the source pose.

A separate check kept the original direction and halved the correction. Five outputs received a damage flag from one review and none received flags from both. The reviews agreed on 4 standing horses and 2 successful actions out of 32. Halving the correction changes the distances, so I kept this check separate from the matched comparison.

I stopped testing additional directions on this set. The next question is whether the moving body part actually leaves its original position while the rest of the scene stays put. The [homepage examples](/#editing) cover different tasks, including object replacement and style transfer.
