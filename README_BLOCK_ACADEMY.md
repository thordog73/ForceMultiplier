# Force Multiplier: Block Academy — one-click direct Codemagic uploader

This package targets the **existing** GitHub repository `thordog73/ForceMultiplier` and the **existing** Apple bundle ID `com.fredesser.forcemultiplier`. The Air Force HTML training code on `main` is not overwritten.

## How to upload

1. Download this ZIP and select **Extract All** into its own new folder.
2. Open the extracted folder and double-click **UPLOAD.cmd**.
3. The **first run only** may ask you for your personal Codemagic API token. In Codemagic go to **Account settings → API token**. Copy the token into the hidden PowerShell prompt. If the script cannot uniquely identify your existing ForceMultiplier app, paste its Codemagic app URL (the one containing `/app/<ID>`). **Never send the token in chat.**
4. Wait for **CODEMAGIC CONFIRMED: BUILD REQUEST ACCEPTED** and a **Build ID**. This is actual API confirmation—not just a GitHub push.
5. Codemagic will open. Check whether the workflow successfully signs and uploads to TestFlight. The build may still fail in signing, compilation or publishing.

Future uploads: double-click **UPLOAD.cmd** again. Windows saves the API token encrypted under your user profile using DPAPI. Credentials are not included in this ZIP or uploaded to GitHub.

## What changed

The previous uploader printed **Codemagic should automatically run** after a GitHub push. That message did not prove a build started. This version deliberately makes `POST https://api.codemagic.io/builds` and refuses to print a success message unless Codemagic responds with a real build ID. The current documented v3 build endpoint is a fallback if the legacy one returns HTTP 404.

If the GitHub push succeeds but Codemagic rejects the API request, the next run **reuses the existing uploaded branch** rather than pushing again. If Codemagic's response is ambiguous, the script stops further automatic requests to avoid duplicate builds; check Codemagic Builds first.

The API token is only for Codemagic. It is **not** your GitHub password or Apple signing credential. Apple signing and App Store Connect integrations must still be configured in Codemagic.

## Troubleshooting

- `Codemagic HTTP 401`: the personal Codemagic API token was rejected. The script discards the invalid saved token; run again and copy the correct one from Account settings.
- Multiple ForceMultiplier apps: paste the URL of the existing Codemagic app when asked. The script does not create a new app.
- No build ID: open Codemagic Builds and verify whether the request was accepted before retrying.
- Same package already accepted: the script opens Codemagic and does not accidentally queue a second build.

This package has been structurally checked, but it has not been run on the user's Windows machine or compiled/signed on Apple's servers here.
