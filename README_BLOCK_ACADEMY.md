# Force Multiplier: Block Academy — Control Charts 3-Max / 10-Correct Update

This **complete** iPhone/iPad source package replaces the earlier patch-only v4 file. It includes the game, native iOS wrapper, icon assets, routes and fleet world, Codemagic workflow, and the original one-button GitHub + direct Codemagic uploader.

## Control Chart Arcade

- Starts automatically in the control-chart game, with two charts to choose from. One chart has the named statistical signal; the other chart does not.
- Each rule starts with a brief full-screen card **explaining the rule**. Tap **Hear rule** or **Play this rule** to hear it on devices that support speech. The current rule stays visible during play.
- First 3 correct puzzles per rule show **2 charts**; remaining 7 show **3 charts**. **Never four or five charts**, including on iPhone.
- Score is **0/10** at the beginning of each rule. Wrong picks don't add to the score; they allow another try.
- After **10 correct**, **Next rule** unlocks the next rule and announces it.
- 13 named control-chart signal rules: six-point trend, beyond 3 sigma, seven on one side, two of three outside 2 sigma, four of five outside 1 sigma, 14 alternating, nine on one side, 15 within 1 sigma, eight outside 1 sigma, 10 of 11, 12 of 14, 14 of 17, and 16 of 20 on one side. Thresholds belong to **different named conventions**; the rulebook identifies each source family.
- Correct signals glow and are circled; small HUD, sound feedback, progress saving, rulebook, and offline play.
- A signal means investigate; it does **not** prove a defect or identify its cause.

## Scheduling

The separate Delivery Routes / Fleet & Maintenance mode remains present and unchanged, including the full-screen city-map experience and 5-to-50-truck scheduling exercises.

## One button to build for your existing iPhone/iPad app

1. Download and **Extract All** from the ZIP. Do not double-click `UPLOAD.cmd` while still inside the ZIP viewer.
2. Double-click **`UPLOAD.cmd`** in the extracted folder. It uses Git for Windows and Windows PowerShell.
3. If asked, supply your **Codemagic API token**, **not your GitHub password**. The uploader encrypts and stores it locally under your Windows account. Do not share your token.
4. Wait for **`CODEMAGIC CONFIRMED: BUILD REQUEST ACCEPTED`** and the **Build ID**. This means Codemagic has accepted a request, not yet that the Apple upload is complete.
5. The configured `ios-release` workflow compiles, signs, and submits to your existing TestFlight app **if the existing Apple signing integration is valid**.

GitHub repository: `thordog73/ForceMultiplier`  
Apple bundle ID: `com.fredesser.forcemultiplier`  
Codemagic workflow: `ios-release`  
No new GitHub repository or Apple app. GitHub `main` and your Air Force HTML files remain untouched by the release-branch uploader.

## Preview

For a browser-only test (without uploading), open `PLAY_CONTROL_CHARTS.html` after extraction. The full native iOS build requires Codemagic/Xcode; the ZIP is **source code**, not a signed `.ipa`.

## Verification limits

HTML, CSS, and JavaScript can be checked locally, including simulated chart rounds and responsive viewports. A real Codemagic build, signed iOS app, and TestFlight submission cannot be verified offline. Do not interpret a successful GitHub push as proof of a Codemagic or TestFlight upload.
