# My CV website

Live at **https://waleedsaeedma.github.io**

All the text on the site is in **`content.js`**. You don't need to touch the other files.

## How to add something

Open `content.js`, find the list, copy one `{ ... }` block, paste it below and change the text.
Keep a comma between blocks. Items show on the page in the same order as in the file.

| To add a… | Edit this list in `content.js` | Files to add |
|---|---|---|
| Course | `courses` | the provider's logo in `img/logos/` (if it's a new provider) |
| Project | `projects` | a screenshot in `img/projects/` (optional; without one you get a colored cover) |
| Job or experience | `experience` (newest first) | – |
| Skill | `skills` (one list, add a name in quotes) | – |
| Degree | `education` | – |

To change the photo, replace `img/profile.jpg` (keep the same file name).

## The downloadable CV (`cv.pdf`)

`cv.pdf` is the website itself saved as a PDF (A4, 2 pages). In the PDF, projects are a plain list (name + short explanation),
and a project with `inPdf: false` in `content.js` appears on the website only.
**After changing `content.js`, make it again** so the PDF matches the site:

```
"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless=new --no-pdf-header-footer --virtual-time-budget=5000 --print-to-pdf="C:\Users\AD23\waleedsaeedma.github.io\cv.pdf" "file:///C:/Users/AD23/waleedsaeedma.github.io/index.html"
```

Or open the site in a browser, press Ctrl+P, choose "Save as PDF" and turn off "Headers and footers".

## Publish a change

```
git add -A
git commit -m "Add new course"
git push
```

The live site updates 1–2 minutes after the push.

Before pushing, change the `?v=` number in `index.html` (3 places, e.g. to today's date and time) so browsers load the new
`style.css`, `content.js` and `main.js` instead of an old saved copy. The Download CV link always opens the newest `cv.pdf`.

## Copyright

© 2026 Waleed Saeed Mohammed Ahmed. All rights reserved.

This repository is public so that GitHub Pages can host the website. It is **not open source** and has no license.
The text, photo, CV and images may not be copied, changed or published elsewhere without written permission.
