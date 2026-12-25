# SWoC Season 7 Helper & Guide

A dark, glass-styled workspace for the SWoC Season 7 open-source season.

## Workspaces

- **SWoC Season 7 Helper** opens the season overview and timeline, project directory, mentor shortlist, and point and certificate tracker. Bookmarks and tracker entries are saved in browser local storage.
- **PR Diff Auditor** opens the repository and pull request workspace, with a diff view and a Markdown preview.

Use **← Home** in the sidebar to return to the workspace selector.

## Local setup

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. To check types and create a production build, run:

```sh
npm run lint
npm run build
```

GitHub access is optional for the helper. The repository workspace offers an optional GitHub Personal Access Token field for authenticated API requests. Public repositories can be used without a token, subject to GitHub's API rate limits.
