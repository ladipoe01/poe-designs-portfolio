# Poe Designs portfolio

Static site for Enoch Olakanmi. No build step. Hosted on Vercel from GitHub.

## Adding design pieces
1. Put image files in `assets/work/`.
2. Open `content.js`, find the niche, add to its `pieces` array:
   `{ image: "assets/work/file.jpg", title: "Project name", year: "2026", note: "One short line." }`
3. Commit and push. Vercel redeploys.

Sections with no pieces show coverage tiles. Nothing fake is presented as real work.
