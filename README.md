# PromptShield — Go Live version

A browser-only HTML/CSS/JavaScript prototype inspired by the PromptShield concept. It scans typed prompt text for a few common prompt-injection phrases and patterns that resemble email addresses, phone numbers, or API keys. The rules are a learning demo and are not a complete security firewall.

## Run with VS Code Live Server

1. Extract this ZIP.
2. In VS Code, choose **File → Open Folder** and select the extracted `promptshield-golive` folder.
3. Install the **Live Server** extension if you do not already have it.
4. Open `index.html`, then click **Go Live** in the VS Code status bar (or right-click the file and choose **Open with Live Server**).
5. Type a sample prompt and click **Scan prompt**.

No Python or package installation is needed. Keep this prototype local and do not paste real secrets into it. Because all checks happen in the browser and use simple pattern matching, it does not protect an actual model or backend.

## Files

- `index.html` — page structure
- `styles.css` — layout and appearance
- `app.js` — browser-side demo checks
