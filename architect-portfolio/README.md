# 3D Distributed Systems Architect Portfolio

A responsive React + Tailwind CSS + Three.js portfolio starter for a Java / Spring Boot / distributed systems performance architect.

## Features
- Interactive Three.js network-sphere hero scene (with reduced-motion support)
- Responsive navigation and mobile layout
- Work, consulting services, engineering approach, about and contact sections
- Expandable project details
- GitHub Pages deployment configuration

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages (recommended: GitHub Actions)

This project includes `.github/workflows/deploy.yml`. It builds and deploys the site automatically whenever you push to the `main` branch. The workflow automatically sets Vite's base path to the repository name, so you do not need to edit `vite.config.js`.

1. Create a GitHub repository, for example `distributed-systems-portfolio`.
2. Push this project to the repository's `main` branch.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment → Source**, select **GitHub Actions**.
5. Open the **Actions** tab and wait for **Deploy portfolio to GitHub Pages** to finish.
6. Your site will be available at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

For a repository named `USERNAME.github.io` (a user site), the Vite base path should be `/` rather than the project-site path. The included workflow is configured for a project repository.

## Personalize before publishing

Search and replace these placeholders in `src/App.jsx`:
- `YOUR_EMAIL@example.com`
- `YOUR-LINKEDIN`
- `Your Name` is not hard-coded; edit the brand/identity text as preferred.

Also review the experience claim marked with an asterisk. Keep only verifiable years and replace project statuses with completed status only after you have real benchmark evidence. The performance lab and distributed order system are explicitly marked as in progress/planned.

## Project status guidance

Do not claim performance improvements, throughput numbers, client engagements or production results until you have measured and can reproduce them. Add benchmark reports, load-test scripts, architecture decision records and diagrams as each case study is completed.
