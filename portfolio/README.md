# Hima Bindhu — Portfolio

A dark, editor/IDE-themed portfolio built with plain HTML, CSS and JS.
No build tools, no frameworks — just open it and go.

## Files
- `index.html` — all content
- `styles.css` — the design system (colors, type, layout)
- `script.js` — typing effect, scroll reveal, active-tab highlighting, contact form logic
- `images/avatar-placeholder.svg` — placeholder photo (see below)

## 1. Add your real photo
1. Save your photo as `images/photo.jpg` (any name is fine).
2. In `index.html`, find this line inside the hero section:
   ```html
   <img src="images/avatar-placeholder.svg" alt="Hima Bindhu Chidurupula" id="avatar-img">
   ```
   Change `src="images/avatar-placeholder.svg"` to `src="images/photo.jpg"`.
3. For best results use a square-ish photo (roughly 1:1) — CSS will crop it to a rounded square automatically.

## 2. Make the contact form actually email you
The site is static, so a real backend is needed to deliver form messages — **Formspree** does this for free with zero code:

1. Go to https://formspree.io and sign up with **bindhuh482@gmail.com**.
2. Create a new form. Formspree gives you an endpoint like:
   `https://formspree.io/f/abcd1234`
3. Open `index.html`, find:
   ```html
   <form id="contact-form" class="reveal" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```
   Replace `YOUR_FORM_ID` with your real ID (e.g. `abcd1234`).
4. Formspree will send you one confirmation email the first time — click confirm, and you're live.
5. Until you do this, the form will politely fall back to opening the visitor's email app (`mailto:`) addressed to you — so you never lose a message, but Formspree gives a smoother in-page experience.

## 3. Run it locally in VS Code
- Install the **Live Server** extension in VS Code.
- Right-click `index.html` → "Open with Live Server".
- Or simply double-click `index.html` to open it in a browser (form submission needs Live Server or any local server to work properly with fetch — double-clicking still works fine for browsing).

## 4. Deploy it for free (optional)
Once it looks right locally, you can put it online for free with any of:
- **GitHub Pages** — push this folder to a repo, enable Pages in repo settings.
- **Netlify / Vercel** — drag-and-drop the folder onto netlify.com/drop for an instant live URL.

## Customizing
- Colors, fonts and spacing all live at the top of `styles.css` under `:root`.
- Add or edit projects/certifications directly in `index.html` — each is a plain HTML block, no data files to manage.
