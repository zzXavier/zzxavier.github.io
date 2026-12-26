# One-step image editing on PIE-Bench

This kit checks how three ChordEdit settings trade off background preservation and text alignment on SD-Turbo and SwiftBrush v2. It reproduces the arithmetic from task means. Generating new images and scoring them would require the models and benchmark data, which are outside this kit.

## Run the check

Extract the ZIP and run this command in the extracted folder with Python 3.8 or newer.

```sh
python reproduce.py
```

The script needs only the standard library. It reads `editbench.csv` beside the script, or takes a CSV path as its first argument. It pools the ten task categories for each model and method and checks all six overall rows within an absolute tolerance of 0.000000001. It compares drift correction with both Original and Matched size. The LPIPS change is relative to the chosen baseline. The other differences are correction minus baseline in the original units.

## Experiment

These three settings were selected from a wider experiment to examine the role of edit magnitude. The correction uses a residual update of the form discussed by Deutch et al. in [TurboEdit, equations 7 and 8](https://arxiv.org/html/2408.00735v1#S4.SS2). The baseline is [ChordEdit](https://arxiv.org/abs/2602.19083).

All six runs used the same 700 requests from 692 distinct source images at 512 × 512, seed 42, in float32. Each edit took one step with two sequential U-Net calls. The first call grouped four predictions at noise levels 0.90 and 0.75 with relative weights 1 and 6. The second call refined the result at 0.30, reusing the same noise. The two alternatives batched an extra prediction into the second call. Masks were used only for evaluation.

- **Original** applies the usual ChordEdit refinement under the target prompt.
- **Drift correction** also reconstructs the source under its original prompt. It subtracts the change introduced by this reconstruction from the edited result in latent space.
- **Matched size** keeps the direction of the original edit and scales its distance from the source to match the corrected edit. This tests how much of the difference can be explained by edit size alone.

## Reading the CSV

| Column | Meaning | Weight |
| --- | --- | --- |
| `clip` | CLIP alignment with the target text on a 0–100 scale. Higher is better. | `n` |
| `lpips` | Background perceptual distance from the source, multiplied by 1,000. Lower is better. | `bg_n` |
| `psnr` | Mean per-edit background peak signal-to-noise ratio in dB. Higher is better. | `bg_n` |
| `seconds` | Mean seconds per edit on an NVIDIA GeForce RTX 5090, from input encoding through final decoding. One warm-up per setting was excluded. | `n` |

Each score uses the full image with the excluded region filled in black. CLIP retains the edited region and the background measures retain its complement. All 700 requests contribute to CLIP and timing. Only 556 have background pixels. In particular, the style category has just 2 usable backgrounds among 80 edits.

These are descriptive results for one seed and three selected settings. A change in CLIP or LPIPS cannot establish how often a person would judge an edit successful. The HATIE examples on the website come from a separate experiment.
