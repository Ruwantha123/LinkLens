# LinkLens — Commented Frontend Source (Mini Project)

This is a frontend-only student demonstration. It is **not** a real phishing scanner.

## Files
- index.html: all visible pages and HTML elements (with section comments)
- style.css: colours, card styling, phone layout and responsive design
- script.js: navigation, example message checks, quiz, and UI behaviour
- images/logo.png: extracted PNG logo (it was Base64-embedded in the original HTML)

## Run in VS Code
1. Extract the ZIP.
2. Open the `LinkLens_Commented_Source` folder in VS Code (File > Open Folder).
3. Right-click `index.html` and choose **Open with Live Server** if you have the extension.
4. Or double-click `index.html` to open it in Chrome. No server setup is required for the frontend demo.
5. To edit: change HTML in `index.html`, colours/styles in `style.css`, and behaviour in `script.js`.
6. Press Ctrl+S in VS Code and refresh your browser.

## Important security notes
- The login and signup forms are simulated. They DO NOT create accounts or save passwords.
- The checker uses only local pattern/rule checks. It DOES NOT contact a server or verify link ownership.
- Never enter actual banking passwords, OTPs or card details into demo websites.
- A low-risk-looking result is not proof a link is safe.

## Code map
- HTML: look for `<!-- SCREEN: ... -->` comments above welcome, signup, login, home, check, result, help, learn, and profile.
- CSS: look for `/* ========== ... ========== */` comments grouping the styling rules.
- JavaScript: numbered sections explain the functions. `check()` holds the simple risk analysis.


