---
layout: single
title: "The missing bicycle"
permalink: /notes/missing-bicycle/
author_profile: true
description: "A four-step adapter ran 4.2 times as fast. How much of that lead would survive a check for missing objects?"
research_note: true
---

On one prompt in my [few-step diffusion experiment](/projects/few-step-diffusion-distillation/), the adapter I trained left out a bicycle. For the benchmark, that run finished as soon as the image appeared. For someone waiting for a picture of a bicycle, the clock was still running.

## How many chances does a faster model get?

I varied the number of sampling steps and tested a Stable Diffusion teacher, a public consistency adapter and my own adapter. These two settings from the 256-pixel benchmark on my laptop RTX 4060 illustrate the size of the speed difference.

| Model | Steps | Median latency |
|:---|---:|---:|
| Teacher | 20 | 2.774 s |
| My adapter | 4 | 0.655 s |

Consider a time budget of one teacher run. If every generation took exactly its median time, I could fit four attempts with my adapter into 2.620 seconds. That would leave just 154 milliseconds to decide which image to keep.

This is a thought experiment. The sum of four median times tells me little about how often four real runs would finish before the deadline. It also leaves out the cost of inspecting the results. A person choosing between four pictures might spend longer on that decision than the model spent drawing them.

## A test I would run next

I would start with prompts that each specify an object a reviewer can identify. For the bicycle prompt, I would hide the model names, shuffle the images and ask reviewers whether they could see a recognizable bicycle. I would score the rest of the prompt separately so a bicycle in the wrong setting could still fail the full request.

Then I would give each model the same wall-clock budget and a fixed sequence of seeds per prompt. I would record the completion time of each image and have reviewers label the outputs afterward. At each deadline, I could count the prompts for which the model had produced at least one acceptable image. Prompts with no success would stay in the denominator.

That gives an upper bound on what a perfect selector could deliver. I would also plot the fraction of prompts whose first image arrived by the deadline and passed review. The gap between those curves would tell me how much a useful retry policy could buy. One missing bicycle gives me a reason to measure that gap. It tells me very little about its size.
