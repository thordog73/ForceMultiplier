# Force Multiplier: Block Academy — Statistical Investigations (advanced design reference)

**Status:** Proposed university-level course architecture, accompanied by a playable case-study prototype. This document does not certify college equivalency. Historical mentors in the game are educational references, not endorsements, simulated quotations, or exact impersonations. All case data are synthetic.

## Mission

Make statistics an enjoyable mobile puzzle game in which the player acts as the analyst. **Every case should require an interaction with data or a decision**, not merely the selection of a vocabulary definition. Move and fit blocks, build a research plan, sample a population, classify evidence, diagnose model failures, and communicate what the data do and do not support.

## Entry path: 50 skills to college statistics

Keep the existing five DSST-aligned introductory worlds, ten skills each: Foundations, Probability, Correlation and Regression, Sampling Distributions, Inferential Statistics. Provide exam study information with independent-practice disclaimers and crosswalks to the published DSST outline. This is not a DSST-accredited product.

## Advanced course, proposed 300-level scope

1. **Study design and statistical ethics:** questions, estimands, sampling frames, random assignment, blinding, preregistration, ethical reviews and limitations.
2. **Probability and inference:** conditional probability, joint distributions, expectation, likelihood, estimation, sampling distributions, bootstrap and permutation tests.
3. **General linear and generalized models:** multiple regression, interactions, logistic regression, count models, diagnostics, least squares and prediction limits.
4. **Causal inference:** DAGs, confounding, selection bias, experiments, matching, difference-in-differences, identification assumptions, interpretation.
5. **Analysis of designed experiments:** randomized blocks, factorial designs, ANOVA, treatment interactions and multiple comparisons.
6. **Simulation and computation:** reproducible analyses, random seeds, uncertainty, Monte Carlo, missing data and data provenance.
7. **Survey and public-policy analytics:** survey wording, nonresponse, weighting, margins of error, subgroup analyses, neutral reporting and ethical aggregation.
8. **Quality engineering and SPC:** common/special causes, Nelson-style run rules, data quality, process stability, capability, decision costs, Deming's funnel demonstration, Jidoka and Kanban.
9. **Probability-based decisions:** Type I/II errors, statistical power, sample-size planning, p-values, confidence intervals, practical effects and false discovery control.
10. **Professional communication:** present effect, uncertainty, limitations, what is unknown, and defensible next actions to a nontechnical stakeholder.

## Advanced course, proposed 400-level scope

1. Mathematical statistics: likelihood, sufficiency, bias and efficiency of estimators, decision functions and loss.
2. Bayesian inference: prior modeling, posterior computation, prediction, sensitivity and hierarchical models.
3. Time-series and forecasting: autocorrelation, trend, seasonality, ARIMA and time-series validation.
4. Advanced experimentation: sequential testing, adaptive allocation and multiple-testing adjustment.
5. Complex observational studies: missing-data mechanisms, selection effects, propensity methods, IV assumptions and sensitivity analysis.
6. Advanced statistical modeling: multilevel / mixed effects, generalized linear models, survival analysis, nonparametric methods, regularization and cross-validation.
7. Multivariate and high-dimensional methods: principal components, clustering, multiple comparison risks and out-of-sample performance.
8. Statistical computing practice: reproducible scripts in Python/R, data lineage, privacy, code review, diagnostics and independent project reports.

**For a true degree-level equivalence claim, add actual proofs or derivations as appropriate, real-data labs, R/Python computing, faculty review, independent examination, and performance validation.** A puzzle completion badge is not a university grade or professional certification.

## Six playable careers

- **Education:** evaluate tutoring, attendance, reading interventions and school program effects; avoid comparing self-selected high-achievers to everyone else.
- **Medicine:** fictional screening programs, clinic process changes and ethically constructed comparisons; teach risks, uncertainty, and the distinction between observational and randomized studies. The game never prescribes treatment.
- **Civic polling:** neutral, nonpartisan survey methodology, nonresponse and sampling error. Do not use targeted political persuasion as an objective.
- **Business analytics:** checkout conversions, customer support, retention, practical significance and A/B testing.
- **Factory quality:** defect trends, common and special causes, Deming's warnings about tampering, Toyota's Jidoka and Just-in-Time, and Ishikawa cause hypotheses.
- **Logistics:** delivery times, bridge bottlenecks, fleet performance, control limits, sampling and operational decisions.

## Implemented in this build

Six careers × ten interaction systems × six synthetic parameter/context variants = **360 playable cases**. The combinations are algorithmic and share game engines; they are not 360 independently researched, validated empirical studies.

1. **Build a fair study:** move blocks into Question, Design, Measure, Interpret.
2. **Find special cause:** choose which of three control charts signals an investigation; revealed observations are highlighted.
3. **Type I / Type II:** decide using p and alpha; after the decision the fictional ground truth is revealed to classify the error.
4. **Rescue the sample:** sort eight sampling methods into defensible and biased selection categories.
5. **Bootstrap:** draw observations with replacement, construct three bootstrap samples and compare their means (illustrative; three samples are insufficient for a practical confidence interval).
6. **Regression:** move slope and intercept controls; the line changes and squared error is scored against the least-squares minimum.
7. **Confounding:** select a common cause and improve the comparison strategy.
8. **Practical decision:** balance statistical significance, magnitude, uncertainty and limitations rather than overclaiming.
9. **Power:** move sample-size blocks and observe an approximate two-sided z-test power calculation for a balanced two-arm study.
10. **Bayesian screening:** build true-positive and false-positive piles for a fictional test to calculate positive predictive value.

## Next mechanics to develop, not yet playable

Factorial ANOVA, chi-square on contingency tables, permutation tests with histogram distributions, logistic regression with probability blocks, survival curves, competing statistical models, time-series forecasting, hierarchical shrinkage, multiple testing / false discovery, Monte Carlo, text classification, design of experiments, mathematically evaluated confidence intervals, real-dataset import, reproducible code and a full capstone brief.

## How to measure learning

- **Played:** completes the puzzle with feedback and optional hints.
- **Learned:** solves ten meaningful variations without memorizing a fixed answer pattern.
- **Mastered:** solves fresh, cross-domain tasks with no hints; interprets uncertainty and limitations and completes delayed review.
- **Advanced-ready:** analyzes an unfamiliar dataset using appropriate tools and a transparent reproducible report that a professor can assess.

## Historical context (source-grounded)

- W. Edwards Deming, variation and funnel/tampering: https://deming.org/explore/the-funnel-experiment/
- Toyota Production System, Just-in-Time and Jidoka: https://www.toyota-global.com/company/history_of_toyota/75years/data/automotive_business/production/system/change.html
- American Statistical Association, 2026 GAISE recommendations: https://magazine.amstat.org/blog/2026/09/01/gaisecollege/
- UC Berkeley STAT 135: https://stat135.berkeley.edu/
- UC Berkeley STAT 151A: https://stat151a.berkeley.edu/fall-2026/syllabus/
- UC Berkeley STAT 153: https://stat153.berkeley.edu/spring-2026/syllabus/
- MIT 18.650 / 18.655: https://student.mit.edu/catalog/m18b.html
- CDC Field Epidemiology study design: https://www.cdc.gov/field-epi-manual/php/chapters/design-conduct-analyze-field-studies.html

All user-facing exercises, voices, diagrams and story text are original teaching material, with source-derived concepts paraphrased. No historic person, university or company endorses this app.
