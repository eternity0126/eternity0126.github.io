# Personal homepage (Astro)

Requires Node.js 22 or later. Ruby and Jekyll are no longer needed.

```sh
npm ci
npm run dev
```

Open http://localhost:4321/ for the homepage and http://localhost:4321/project/fecosplat/ for the paper page.

- `src/data/profile.json`: name, avatar, bio and contact details.
- `src/content/about.md`: homepage content (currently retains the original template placeholders).
- `src/pages/index.astro`: homepage layout and styles.
- `project/fecosplat/`: prebuilt paper page, copied into the Astro public assets during dev/build.

Build with `npm run build`; preview the build with `npm run preview`.

In GitHub Settings ? Pages, select **GitHub Actions**. The deploy-pages workflow builds and deploys on pushes to main/master. Legacy Jekyll files are retained as reference and are not used by the Astro build.
