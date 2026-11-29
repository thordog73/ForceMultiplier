# Force Multiplier: Block Academy — College Statistics + Advanced Case Studio v8

## Upload to your existing iPhone/iPad TestFlight app
1. Extract this entire ZIP into a new folder on Windows.
2. Double-click `UPLOAD.cmd` at the top level.
3. The script stages the app in the existing `thordog73/ForceMultiplier` repository on a new release branch and **directly requests** a Codemagic `ios-release` build. It does not assume a GitHub webhook worked.
4. Verify **CODEMAGIC CONFIRMED: BUILD REQUEST ACCEPTED** and the Codemagic Build ID in the console, then monitor signing and TestFlight publishing. The app is not installed on any device until the cloud build and Apple processing succeed.

Uses the **existing** Apple bundle identifier `com.fredesser.forcemultiplier` and app. It does not modify the Air Force training HTML on the repository's `main` branch. Requires configured Codemagic API token and existing Apple signing integration.

## What this build opens
`BlockAcademy_50_Skills.html` is the first screen. It contains 5 DSST-aligned worlds with 10 skills each, draggable answer tiles, sorting/ordering puzzles, 10-block picture completion, old-skill reviews, free-life rewards and a DSST-outline crosswalk.

Older Control Charts, Six Sigma, and Scheduling/Fleet modules remain available as bonus worlds. Data saved on the device. All primary gameplay and source assets are offline. The authoritative DSST and ACE links are outbound optional web links.

## Credit and legal notice
This is independently authored practice software, **not an official DSST product**. The DSST examination outline describes five content domains; verify its current content weights with DSST before making an exam-alignment claim; our 50 individual skills and their mastery badges are our own curriculum. Studying this material does **not** itself award college credit or guarantee a passing exam score. Confirm the current content and credit-acceptance policy with Prometric/DSST and your receiving college.

Official exam information: https://getcollegecredit.com/prepare-for-a-test/
ACE credit recommendations: https://www.acenet.edu/National-Guide/Pages/Course.aspx?cid=b3357313-86c4-ea11-a812-000d3a378a3a&oid=09099b28-9016-e811-810f-5065f38bf0e1&org=Prometric+Inc,+DSST+Credit-by-Exam

This is a substantive playable **course prototype**, not an accredited, validated exam-preparation course. More item banks, worked examples and a realistic timed mock exam should be completed and validated before marketing it as exam-ready.


## Voice Director v7 — changes

The game now has a **🎙 Announcer** control. It includes ten presets from the supplied
Voice Studio (arcade announcer, game show, professor, drill instructor, chill coach,
mad scientist, movie trailer, mission control, deliberately boring comparator, and off).

All three learning games share the chosen voice personality, device voice, speed,
and reaction frequency. Narration covers new rules, correct and wrong choices, extra
lives, and 10-block picture rewards. The default speaks at important moments rather
than every interaction. Settings are saved across game worlds.

On iPhone and iPad, the bundled **AVSpeechSynthesizer** voice bridge talks through
Apple's installed voices, even if WKWebView JavaScript speech synthesis is unavailable.
No internet speech service, recording, or account is used. Availability/character of
installed voices varies by device. The HTML-only preview falls back to Web Speech API.

Existing DSST checklist, statistics course progression, 13 control-chart rules,
scheduling worlds, app bundle identifier, and one-button Codemagic upload are preserved.
The latest iOS source is not a signed IPA. The Codemagic and Apple upload must still succeed.


## Statistical Investigations — advanced game v8

The introductory 50-skill course now links directly to an additional **Advanced Case Studio**. The studio is also visible from the all-worlds launcher. The native iOS page allowlist, Codemagic file check, and GitHub upload requirements include its offline HTML.

- 6 career worlds (education, clinical research, nonpartisan civic research, business, factory, logistics)
- 10 physical block puzzle systems (build studies, control-chart signals, Type I/II, sample bias, bootstrap, slope/intercept, confounding, decision-making, study power, Bayesian updating)
- 6 synthetic, parameterized versions for each career/method pair: **360 playable cases**
- Voice Director, lives, fundamentals review, picture-piece progress, local save, touch and tap-to-place

These are algorithmically varied teaching cases, **not 360 independent real-data investigations**, and are **not yet an accredited 300/400-level course**. See `ADVANCED_CURRICULUM.md` for detailed professor-review curriculum, missing lab mechanics, and verification plan. Historic principles are not endorsement or fabricated quotations.


## Voice type selector — v9
On the **Choose Your Announcer** screen, directly below the announcer personality cards,
choose **Male / Female / Auto**. Tapping one saves the preference and reads a sample.
The optional **Exact iPhone / device voice** menu below it can override the preference.
Choosing a voice type again clears the exact-voice override. Personality, voice type,
frequency and speed are separate controls. Preferences stay saved on the device.

The iOS application reads Apple's actual AVSpeechSynthesisVoice.gender metadata
and chooses an English voice that matches the selected preference, favoring US-English
and higher-quality installed voices. If there is no matching voice, the device defaults
will be used; an exact installed voice can always be selected. Web browsers often do
not report gender, so browser-only preview selection is best-effort.

All statistics worlds, the 50-skill DSST preparation course, advanced cases,
control charts, scheduling, saved progress, the current Apple bundle identifier,
and the GitHub/Codemagic upload workflow are preserved.
