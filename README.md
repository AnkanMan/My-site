# A Curious Mind — notes by Ankan Man

**Live website: https://ankanman.github.io/My-site/**

A personal notebook on the web: physics, paintings, poems, code, apps, and AI/ML. The v3 notebook design was approved on 12 December 2026. The homepage is light and personal; each interest has its own page.

## Pages

| Page | Content |
| --- | --- |
| `index.html` | Personal introduction, animated notebook sketch, and collection links |
| `physics.html` | 12 live experiments, search/categories, model notes, and source notebooks |
| `art.html` | Painting collection/lightbox and poetry collection/reader |
| `geek.html` | Searchable projects in Codes, Apps, and AI & ML |
| `404.html` | Missing-page recovery |

Read `Site.md` for the user’s brief and `DEVLOG.md` for decisions and validation. Read `Physics I can see/PROJECT_CONTEXT.md` before changing scientific content.

## Preview locally

Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Visit `http://localhost:8000`. There are no npm packages, external font/CDN dependencies, backend services, API keys, or account requirements. Python is only a development/packaging convenience; the published website is ordinary static files.

## Prepare a small upload

```bash
python3 scripts/build_site.py --zip
```

The script produces `_site/` and `_site.zip`. It validates local links and packages only the pages, local assets/content, `.nojekyll`, and the 12 original standalone physics HTML files. Notebooks, videos, phase scans, previews, logs, and tool directories are excluded. Local research files and notebook outputs are never changed.

Preview the actual payload:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory _site
```

Generated output is disposable. Make edits in the source files, then rerun the packaging command; edits inside `_site/` are overwritten.

## Host on GitHub Pages

The selected repository is [AnkanMan/My-site](https://github.com/AnkanMan/My-site), branch `main`. Upload and publication were authorized on 12 December 2026. See `DEVLOG.md` for the latest verified deployment state. The site is published at `https://ankanman.github.io/My-site/`; deployment and live-browser checks passed on 12 December 2026. The instructions below also describe how to republish or migrate the site.

### Simple: upload the prepared static files

1. Create a public GitHub repository. A repository named `AnkanMan.github.io` serves the username homepage; another name serves a project site under `https://AnkanMan.github.io/REPOSITORY/`.
2. Extract `_site.zip` and upload its **contents** into the repository root. The root must contain `index.html`, `assets/`, `content/`, and `Physics I can see/`, rather than an enclosing `_site` directory. Include `.nojekyll` from `_site/` if the upload interface hides it; it is optional for this payload’s current filenames.
3. In the repository’s **Settings → Pages**, select **Deploy from a branch**, then the branch containing the files (usually `main`) and **/(root)**. Save.
4. Wait for GitHub’s Pages deployment and open the URL GitHub reports. Preserve directory names and capitalisation.

The generated ZIP contains the website, not the development tools. Keep this source folder locally for future changes; regenerate and upload updated files when needed.

### Source repository: use the supplied workflow

If you prefer to maintain website source in GitHub, include these files/directories:

- `index.html`, `physics.html`, `art.html`, `geek.html`, `404.html`, `.nojekyll`
- `assets/`, `content/`, `scripts/`, `.github/workflows/pages.yml`, `.gitignore`
- The twelve `.html` players under `Physics I can see/`, preserving their paths
- `README.md`, `Site.md`, and `DEVLOG.md` for maintenance context if you want them in the source repository

You do not need to upload the large research notebooks or MP4s for hosting. In **Settings → Pages**, select **GitHub Actions**. The workflow builds and verifies `_site`, uploads that directory as the Pages artifact, and deploys it on pushes to `main` or a manual workflow run. If your branch is named differently, update the workflow’s branch filter.

The workflow follows [GitHub’s custom Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages). Relative asset and player paths support both username sites and repository subpaths. A custom domain can be configured later after choosing the destination.

This environment’s `.git/` contains no repository metadata. Uploads use the connected GitHub tools rather than a local Git checkout. Repository files are maintained on `main`; the workflow publishes only `_site/`. **Settings → Pages → Source: GitHub Actions** is configured and publishing works. The repository was made public by the owner on 12 December 2026.

## Update personal content

### Introduction and identity

Edit the introductory letter in `index.html`. The common identity is **A Curious Mind / notes by Ankan Man**. Header/footer markup is intentionally static in each page, so it works without JavaScript; update all five HTML files if changing the name or navigation.

The supplied information does not include a full biography or portrait. No employer, qualifications, location, or personal contact details have been inferred.

### Paintings

Place image files under `assets/art/`. Add an entry in `content/collections.js`:

```javascript
paintings: [
  {
    title: 'Your painting’s title',
    year: '2026',
    medium: 'Watercolour on paper',
    image: 'assets/art/your-painting.jpg',
    alt: 'Describe the picture for visitors who cannot see it',
    description: 'Your note about making this piece.'
  }
],
```

Use appropriately sized web images rather than full camera originals. Paintings open in a larger viewer; Escape or Close dismisses it. No stock/demo art is presented as your own.

### Poems

In the same content file, add:

```javascript
poems: [
  {
    title: 'Your poem’s title',
    year: '2026',
    language: 'English',
    lines: ['Your first line', 'Your second line', '', 'A new stanza']
  }
],
```

Empty strings preserve stanza breaks. Unicode text supports different languages. The gallery shows an excerpt and opens the full poem in a reader. Text is rendered as text, not HTML.

Both collections deliberately start empty because no original paintings or poems were supplied.

### Projects

Edit `projects` in `content/collections.js`. Categories are `codes`, `apps`, and `ai-ml`. Each project uses `title`, `category`, `kind`, `description`, `note`, `source`, and `tags`; an optional `demo` URL and `demoLabel` add a second link.

Current selections were verified against public repository READMEs on 12 December 2026:

- [ASCENT](https://github.com/AnkanMan/ASCENT_T2), a Kotlin self-development app based on the app credited to Tirthankar Mandal in its README
- [Physics I can see](https://github.com/AnkanMan/Physics-I-can-see)
- [Tic-tac-toe](https://github.com/AnkanMan/TIC-TAC-TOE/blob/master/README.md), described there as the author’s first project
- [Basic salary prediction](https://github.com/AnkanMan/Basic-Salary-Prediction/blob/main/README.md), a simple linear-regression learning project

No old hosted project endpoint is advertised as a working demo. The bot repository inspected during research credits an upstream author, so it was not presented as original work.

### Physics

The catalogue, explanatory notes, suggested experiments, and notebook links are in `assets/site.js`. The simulation solvers remain in their original HTML files and adjacent Python helpers.

- Open a card to run its real browser simulation.
- Copy experiment link generates a link such as `physics.html#experiment=tokamak`. Hosted links open directly into that experiment; file URLs only work on the same computer.
- The full-page link provides more room for player controls, particularly on a phone.
- Closing the player unloads its iframe to stop computation.
- Browser controls do not write changes back to the notebooks or videos.

Changes to science belong in the notebook and generator helper, followed by regeneration and appropriate parity checks. The website’s decorative canvas is geometry, not a physical simulation.

## Styling and checks

- `assets/site.css`: shared layout, dark physics theme, collections, and identity
- `assets/light.css`: light theme for art, code, and homepage
- `assets/notebook.css`: approved personal homepage layout
- `assets/collections.js`: collection rendering/readers and project filtering
- `assets/favicon.svg`: orbital identity mark

Before publishing, rerun `python3 scripts/build_site.py`, then check the generated payload in a browser: navigation, mobile layout, search/filtering, keyboard controls, and player launches. Original research files should remain unchanged unless scientific edits were requested.
