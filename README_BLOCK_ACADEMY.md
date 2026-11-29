# Force Multiplier: Block Academy — v5 Statistics Course Edition

## What's in this build

This package replaces the existing Force Multiplier iOS **game build** and retains
its App Store Connect identity (`com.fredesser.forcemultiplier`). It is **not**
a change to the Air Force HTML training artifact. The Windows helper pushes a
release branch in the existing `thordog73/ForceMultiplier` GitHub repository,
leaving `main` and its Air Force HTML source untouched.

### World 1 — Control Charts

* 13 pattern rules (Nelson tests alongside the earlier reference's seven-point
  and n-of-m one-side conventions). The thresholds are identified in the Rulebook.
* At most three large charts per round; two at the start of each new rule.
* Each newly introduced rule has its own color. The six-point increasing/decreasing
  trend is **green**; the violating observations turn green on a correct response.
* After each new rule unlocks, earlier rules return on rounds 4, 8, and 10.
* Ten **first-attempt** correct charts complete a rule. Wrong taps do not count.
* Five free lives per session; after hearts run out, three correct practice
  charts restore two lives. Correct rounds collect blocks; 10 reveal picture art.
* The introduction states and optionally speaks each new rule.

### World 2 — Statistics & Six Sigma (NEW)

15 progressively more advanced chapters, 10 correct answers to complete each:

1. DMAIC and the eight-step improvement process
2. Define the problem — VOC, CTQ, SIPOC and Gemba
3. Process flow and DOWNTIME waste
4. Data types: nominal, ordinal, interval, ratio, discrete, continuous
5. Sampling and measurement reliability
6. Rates: denominators, yields, defects/unit, DPMO
7. Mean, median and mode
8. Range, variation, and standard deviation
9. Choose visualizations (Pareto, histogram, scatter, run, control, box plot)
10. Pareto 80/20 — prioritize causes, cumulative contribution
11. Statistical process control and capability (control vs specification limits,
    Cp and Cpk)
12. Five Whys, fishbone and Six Ms
13. Probability, distributions, confidence intervals
14. Hypothesis tests, p-values, effect sizes, correlation and causal reasoning
15. Improve, control and communicate — PDSA/DOE, FMEA and standard work

* Three touch-friendly answer blocks per question, randomized synthetic cases.
* Earlier course chapters return for cumulative review as the player progresses.
* Correct answers unlock one of 10 pieces of a collectible chapter illustration.
* Five free lives and a no-paywall practice recovery loop.
* Chapter rules are displayed on entry and can be spoken on compatible devices.
* This is educational simulation, **not** Six Sigma certification and not a
  replacement for validating real data or statistical assumptions.

### World 3 — Scheduling & Fleet

Fifteen-stop furniture loop, 1,100-cube capacity, one bridge, expanding
five-to-fifty truck dispatch and maintenance/modifications. Existing version's
operational assumptions remain in place.

## Upload and iOS signing

1. Extract the entire ZIP (do not execute from inside compressed folder).
2. Double-click `UPLOAD.cmd` in Windows.
3. If prompted the first time, enter your **Codemagic API token**, NOT your GitHub
   password. Saved securely with Windows user DPAPI, not shipped with project.
4. The helper pushes the release branch to your original GitHub repository and
   directly requests `ios-release` on the existing Codemagic app.
5. **Wait for actual confirmation**: `CODEMAGIC CONFIRMED: BUILD REQUEST ACCEPTED`
   plus the real build ID. The cloud build is a separate task and must succeed
   before the new app appears in TestFlight.

### Technical requirements

* Existing Git for Windows and browser sign-in.
* Existing Codemagic app with API access and valid App Store Connect integration
  (the YAML refers to `ten-minute-wins-apple`; change it only if your existing
  working Codemagic integration has a different name).
* Existing signing profiles for `com.fredesser.forcemultiplier`.
* iOS 16 or later, iPhone/iPad; `WKWebView` with self-contained HTML/JS.
* Device progress is stored locally with the native `BlockAcademyStore` bridge.

**Verified here:** Zip integrity, JS syntax, browser game logic and screen
layouts; cannot compile/sign IPA in this environment. The upload does not imply
TestFlight publishing completed.
