# Functional specification

Written in December 2026 from the finished demo. This describes current behaviour; it is not an original design document.

## Data

Synthetic only: 6 scenarios and 1,200 trajectories (647 short-gap, 553 long-gap), recorded seed 20261219. The generator script is not included. Each event has a day, module, weight and result: correct (1), incorrect (0) or missing (null).

## Models

**H1, weighted score.** Weighted mean of outcomes. Missing results use a fallback of 0.50. Returns Insufficient when more than 30% are missing.

**H2, Bayesian knowledge tracing.** Prior 0.20, slip 0.15, guess 0.20, learning transition 0.07. Missing results cause no update. Elapsed time is ignored.

**H3, time-aware.** Before each update, the estimate moves toward 0.50:

`p = 0.5 + (p − 0.5) × exp(−decay × gap in days)`

The H2 update and transition then apply. Confidence combines observation count, distance from 0.50 and recency. The tier is withheld below 3 observations or 0.60 confidence. Default decay is 0.045 per day.

Tiers: Mastered (0.75+), Developing (0.45+), Emerging (below 0.45). The sliders change the thresholds and decay.

## Cohort experiment

- **Detection lag:** days from the synthetic reference day to the first observed Mastered result. Undetected cases are excluded from the mean and counted separately.
- **Repeatability:** compares final tiers for exact duplicate inputs. This engine is deterministic, so no flips are expected.
- **Masked input:** hides the first observed result and compares final tiers. This is a sensitivity test, not a repeatability test.

Scenario and cohort results can be exported as JSON.
