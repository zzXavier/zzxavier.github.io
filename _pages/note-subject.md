---
layout: single
title: "What did the reference image preserve?"
permalink: /notes/subject-consistency/
author_profile: true
description: "Across four edits, a closer match to the reference came with less of the requested background color."
research_note: true
---

Imagine asking an editor to put a product against a blue backdrop. The editor hands back the original photo, untouched. The packaging, lettering and logo are perfect. So is the old background.

That imaginary editor makes a useful baseline. Any measure that gives it full credit for the job is missing part of the request.

## Two scores for the same edit

In my [subject consistency experiment](/projects/subject-consistent-image-editing/), I compared text-only editing with two ways of giving IP-Adapter a reference image. One applied the reference globally, and the other used a mask. I kept the products and random seeds the same across conditions.

Here is the comparison between the text-only and global settings on four held-out requests. The last column measures the share of the background that matched the requested color.

| Input | Reference similarity | Color coverage |
|:---|---:|---:|
| Text only | 0.562 | 22.7% |
| Global reference | 0.589 | 12.4% |

With the reference, mean similarity rose by 0.027 while target color coverage fell by 10.3 percentage points. I would hesitate to say that the product survived the edit better. A similarity score alone cannot tell me whether the tiny letters on the package are still legible.

The averages also leave open an interesting possibility. The request with the largest gain in similarity might be different from the one with the largest loss in color coverage. With just four requests, it would be easy to plot a point for each one and check how often the two measures actually move in opposite directions.

## Where I would look for the difference

I would take one product cutout and place it against two different backgrounds to make two references. The product pixels would be identical. I would then request a third background color and hold the input photo, prompt and seed fixed. Would the output background change when I swapped the references?

I would repeat the swap with global and masked conditioning. If masking reduced the effect of the swap while preserving the lettering, that would support the idea that background information from the reference was influencing the edit. If both settings barely responded to the swap, I would next vary the strength of the reference.

For each pair, I would put a crop of the label beside the full edit. I want to be able to read the product name and see the new backdrop in the same result.
