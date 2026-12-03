# My CV website

Live at **https://waleedsaeedma.github.io**

All the text on the site is in **`content.js`**. You don't need to touch the other files.

## How to add something

Open `content.js`, find the list, copy one `{ ... }` block, paste it below and change the text.
Keep a comma between blocks. Items show on the page in the same order as in the file.

| To add a… | Edit this list in `content.js` | Files to add |
|---|---|---|
| Course or certificate | `courses` | the provider's logo in `img/logos/` (if it's a new provider) |
| Project | `projects` | a screenshot in `img/projects/` (optional; without one you get a colored cover) |
| Job or experience | `experience` (newest first) | – |
| Skill | `skills` (one list, add a name in quotes) | – |
| Degree | `education` | – |

To change the photo or CV, replace `img/profile.jpg` or `cv.pdf` (keep the same file names).

## Publish a change

```
git add -A
git commit -m "Add new course"
git push
```

The live site updates 1–2 minutes after the push.
