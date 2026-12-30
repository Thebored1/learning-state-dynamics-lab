# Learning State Dynamics Lab

An illustrative browser demo comparing three ways to estimate a learner's mastery from sparse, irregular observations.

> **Origin:** created in December 2026 as a demonstration, using synthetic data generated on 2026-12-19. It is not historical source code, an archived experiment, or evidence of work done in an earlier period.

## Run it

Open `index.html` in a browser. There is no build step, server or dependency.

## Test it

Requires Node.js 18 or later.

```bash
node --test
```

## Contents

- `index.html`: the complete demo, including its synthetic dataset
- `docs/SPEC.md`: functional specification, written from the finished code in December 2026
- `test/`: checks of the estimation engine

## Limits

The dataset's cohort sizes and the demo's default parameters were chosen in advance. Agreement with figures reported elsewhere does not corroborate those figures. The models are simplified and have not been validated on real learners.
