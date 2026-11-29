# Force Multiplier: Block Academy — College Statistics v6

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
This is independently authored practice software, **not an official DSST product**. The official DSST outline lists five domains and approximate weights (20%, 15%, 20%, 20%, 25%); our 50 individual skills and their mastery badges are our own curriculum. Studying this material does **not** itself award college credit or guarantee a passing exam score. Confirm the current content and credit-acceptance policy with Prometric/DSST and your receiving college.

Official exam information: https://getcollegecredit.com/prepare-for-a-test/
ACE credit recommendations: https://www.acenet.edu/National-Guide/Pages/Course.aspx?cid=b3357313-86c4-ea11-a812-000d3a378a3a&oid=09099b28-9016-e811-810f-5065f38bf0e1&org=Prometric+Inc,+DSST+Credit-by-Exam

This is a substantive playable **course prototype**, not an accredited, validated exam-preparation course. More item banks, worked examples and a realistic timed mock exam should be completed and validated before marketing it as exam-ready.
