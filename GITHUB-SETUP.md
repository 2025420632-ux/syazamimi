# Publish and edit your portfolio

This setup uses a repository named `YOURUSERNAME.github.io` in your GitHub account.
The website will be available at `https://YOURUSERNAME.github.io`.
Use this exact repository naming pattern: the website's image paths assume the root of a domain.

## First publication

1. Create the repository in your GitHub account and upload the source on the `main` branch.
2. Include `.github`, `src`, `public`, `index.html`, `package.json`, `package-lock.json`, `vite.config.js`, `.gitignore`, and the documentation.
3. Leave out `.tools`, `node_modules`, and `dist`. The `.gitignore` already excludes these.
4. In the repository's Settings > Pages, choose GitHub Actions as the deployment source.
5. In Actions, run Publish portfolio, or push a change to `main`.

The workflow builds the website and publishes it. It also supplies a fallback page for direct React Router links.

## Edit in VS Code

Install Git for Windows and restart VS Code. Link this folder to the repository, or clone the repository and open that clone.
Before editing, use Source Control > Pull to get any changes made on GitHub.
Edit and save your files, preview locally, then use Source Control to stage, commit, and sync your changes.
Every push to `main` automatically publishes the updated website.

## Edit on GitHub

Open a file, choose Edit, and commit your changes to `main`.
Use `src/data/portfolio.js` for project text and links, and `public/images` for pictures.
Pull these changes before continuing in VS Code.

The supplied project demo accounts are visible in the portfolio source and on their project pages.
