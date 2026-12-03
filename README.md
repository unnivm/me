# Static 3D Architecture Portfolio

A framework-free portfolio built with HTML, CSS and vanilla JavaScript. The animated network visual loads Three.js dynamically from a CDN; icons use Lucide from a CDN. If Three.js cannot load, the rest of the page—including the video gallery—continues to work. No npm, React, Vite, build step or GitHub Actions workflow is required.

## Files

- `index.html` — page structure and content
- `styles.css` — responsive design and styling
- `script.js` — interactions and Three.js scene

## Deploy to GitHub Pages

1. Put these files directly in the root of your GitHub repository (for this project, `me`).
2. Commit and push them to the `main` branch.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then Save.

Your project site will be published at `https://YOUR_GITHUB_USERNAME.github.io/me/`.

## Personalize before publishing

Search the files for these placeholders and replace them:

- `YOUR_EMAIL@example.com`
- `YOUR-LINKEDIN`
- Confirm the `10+` years figure and availability statement.

Project statuses are intentionally transparent. Update them as your work progresses and add measured results only after you have verified them.

## Notes

- Internet access is required for Google Fonts, Lucide icons and the Three.js CDN import.
- The rest of the portfolio remains readable if the 3D scene cannot initialize.
- No backend or build process is required.


## Managing a large video library

All video entries live in `videos.json` in the repository root. Add one JSON object per YouTube video. You do not need to edit `script.js` when adding videos.

Example entry:

```json
{
  "videoId": "abc123xyz",
  "title": "Understanding Java thread pools",
  "topic": "Java",
  "description": "A practical explanation of thread pool behaviour."
}
```

The video ID is the part after `v=` in a YouTube watch URL. For a Shorts URL, use the part after `/shorts/`. Separate entries with commas. The gallery supports search, topic filtering and pagination (12 videos per page).

After editing `videos.json`, commit and push the file to GitHub. GitHub Pages will serve the updated catalogue.


## Current video entries

The supplied `videos.json` includes both videos provided: `xPy4S8XfDJQ` and `KqaOkv4os4w`. The gallery automatically builds YouTube thumbnail URLs from each video ID; no image files need to be added.
