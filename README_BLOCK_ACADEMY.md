# Force Multiplier: Block Academy — Corrected ONE-BUTTON TestFlight release

## Fixed: PowerShell Git recursion (call depth overflow)

The previous `UPLOAD.cmd` package had a PowerShell function called `Git` that called itself recursively instead of Git for Windows. This update calls `git.exe` explicitly from an independent function. Pressing Enter at the failed uploader’s pause did not damage your repository.

## Run this, not the earlier Block Academy uploader

1. Download this corrected whole ZIP, right-click **Extract All**, and open the extracted folder. **Use the new extracted folder, not the earlier one.**
2. Double-click **UPLOAD.cmd**. Allow Git for Windows to sign you in through your browser if prompted.
3. The uploader verifies the package, clones your *existing* `thordog73/ForceMultiplier` repository, creates a unique `release/force-multiplier-blockacademy-*` branch, and pushes the new iPhone/iPad project **without changing `main` or deleting Air Force HTML**.
4. The existing Codemagic webhook should detect that release-branch push, launch `ios-release`, sign the app as `com.fredesser.forcemultiplier`, and upload the resulting IPA to the existing TestFlight app **if signing and the App Store Connect integration still work**. The uploader opens Codemagic so you can check the actual result.

This is restored from the **actual `ForceMultiplier-ONE-BUTTON-TestFlight.zip`** release method, not an invented new repository workflow. That older release script pushed `release/force-multiplier-*` branches and its Codemagic YAML had `app_store_connect` publishing enabled. The later Block Academy ZIP accidentally changed the push to `main` and removed automatic TestFlight publishing; this package corrects both.

**Important limitations:** We cannot verify your private GitHub webhook or Codemagic integration from this offline ZIP, and cannot compile/sign an IPA without Xcode and Apple credentials. If the GitHub push succeeds but Codemagic does not show a new build, the webhook may have been disconnected. A GitHub upload is not itself confirmation of a Codemagic or TestFlight upload. Do not submit this source to production App Review without device testing. Existing Force Multiplier local progress may not migrate automatically to this new Block Academy wrapper.

**Required existing configuration:** GitHub `thordog73/ForceMultiplier`; Apple bundle ID `com.fredesser.forcemultiplier`; Codemagic workflow ID `ios-release`; Codemagic Apple integration is detected from the existing GitHub `codemagic.yaml` when possible. The fallback `ten-minute-wins-apple` is the name used by the later November 11 Force Multiplier release; older versions used `Force Multiplier App Store Connect`. If neither matches the current Codemagic account, the signing/publishing stage will need its integration alias corrected. The release workflow uses marketing version `23.0.0` and timestamp-based build numbers.

The public iOS package contains the Control Chart Arcade and 50-truck Delivery/Fleet scheduling game. It does not replace or delete the existing Air Force HTML training source.

### Source structure
- `UPLOAD.cmd` — the single Windows launcher to double-click
- `scripts/Upload.ps1` — Git clone/validation/release-branch push
- `codemagic.yaml` — restored release-branch trigger and Apple TestFlight publishing
- `BlockAcademy/` — offline game assets, icons, native SwiftUI wrapper
- `ForceMultiplierBlockAcademy.xcodeproj/` — iPhone and iPad native project
- `project.yml` — Xcode project configuration source

This ZIP contains no personal GitHub, Apple, or Codemagic credentials. Sign-in is done only through the official Git credential flow on your own computer.

The Git push is not proof that Codemagic started or that Apple received a build. Verify the release in Codemagic/TestFlight after `UPLOAD COMPLETE`. This script does not delete or rewrite GitHub main.
