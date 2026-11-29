# Force Multiplier: Block Academy — Game-First iPhone Redesign v10

## What changed
- App opens into a large **Play** button and a five-world, 50-skill statistics map.
- New gameplay emphasizes moving physical blocks instead of navigating dense lessons and dialogs.
- Introductory skill can be explored in one play; 10 correct plays reveal a picture. The two accomplishments are distinct.
- New original illustrated world scenes and colorful app icon.
- Existing Voice Director (including male/female voice selection) and bonus worlds remain available in menus.
- Prior 50-skill progress migrates into the new course on the same device where the existing native storage is available.
- Read DESIGN_REVIEW_v10.md for scope and academic limitations.

## Upload to your existing iPhone app
1. Extract the ZIP. Do not run UPLOAD.cmd inside a compressed ZIP preview.
2. On Windows, open the extracted folder and double-click **UPLOAD.cmd**.
3. For the existing configured environment, the script uploads its release branch to thordog73/ForceMultiplier and directly requests the `ios-release` Codemagic workflow.
4. Look for the Codemagic accepted build ID; confirm the actual signed IPA and TestFlight processing in Codemagic and App Store Connect.

The ZIP contains **source**, not a signed IPA. It cannot be installed directly by tapping the ZIP on an iPhone. Signing/publishing require the existing Apple credentials.
