# Force Multiplier: Block Academy — Full-Screen Chart Arcade v3

## What changed

The iPhone/iPad app now opens directly to **Control Chart Arcade**, not the long home dashboard.

- Level 1: one six-point trend rule, two full-screen chart blocks. Tap the chart that breaks the rule.
- Level 2: three charts, same rule.
- Level 3: four charts, same rule.
- Level 4: next rule (one observation beyond 3-sigma), two charts.
- Every three levels introduces/strengthens a rule; the later levels show up to five charts.
- **52 levels total**: 39 rule practice levels, then 13 mixed-rule five-chart mastery rounds.
- 13 patterns: five from the earlier 2R051 run rules, plus the beyond-limit and Nelson patterns, including the alternative nine-on-one-side threshold. These are labeled by their reference standard in the rulebook.
- Correct choice highlights the signal, gives instant feedback, and unlocks Next. Incorrect choice permits retry.
- Charts take nearly all of the device screen. The old sliding-block prerequisite is removed from this mode.

The **Delivery & Fleet** world is still available from the menu. Furniture routing uses a full-bleed city map with floating stats and compact movable stop tiles. Fleet dispatch (5–50 trucks) and shop planning remain available as before.

## ONE BUTTON: update existing TestFlight app

1. On Windows: download the ZIP and **Extract All**. Keep the folder structure.
2. Double-click **`UPLOAD.cmd`** at the top of the extracted folder.
3. If asked on the first run, paste your **Codemagic API token**. The script saves it encrypted for the current Windows account. Never share it in chat.
4. The script checks and uploads to your **existing** `thordog73/ForceMultiplier` GitHub repository on a new release branch, leaving `main` and the Air Force HTML untouched.
5. It makes a **direct request** for the `ios-release` workflow of your existing Codemagic application. Look for **`CODEMAGIC CONFIRMED: BUILD REQUEST ACCEPTED`** and a **Build ID**. The GitHub upload alone is not enough.
6. Codemagic then compiles/signs and publishes to your existing TestFlight app *if* Apple signing and the App Store Connect integration remain valid.

**Existing iOS bundle identifier:** `com.fredesser.forcemultiplier`  
**Marketing version:** `23.1.0` (build number generated during the build)  
**Minimum iOS:** 16.0, iPhone and iPad.

## Verification

The web game was tested in headless Chromium on iPhone/landscape/iPad viewports. The chart generator was checked across all 52 levels and 15 randomized variants each: one and only one chart triggers a signal per round. Route levels, fleet scenarios, and touch/click interactions were checked. The exact Xcode build, Windows PowerShell upload, Codemagic API request, Apple signing, and TestFlight processing **cannot be run in this Linux environment** and must be confirmed in Codemagic.

The app is fictional training content; a control-chart signal indicates investigation, not necessarily a defective process or item. Control-chart rule sets are not identical and are labeled accordingly.
