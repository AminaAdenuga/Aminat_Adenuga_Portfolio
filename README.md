# Adenuga Aminat Aderonke: Professional Portfolio

React + TypeScript + Vite + Tailwind CSS + Lucide icons. No backend, no external APIs, and fonts are self-hosted.

## Run it

```powershell
npm install        # first time only
npm run dev        # open http://localhost:5173
npm run build      # production files in /dist
npm run preview    # preview the production build
```

> Node.js: a portable copy is at `%LOCALAPPDATA%\node-portable\node-v26.14.0-win-x64`.
> If `npm` is not recognised, run this first in PowerShell:
> `$env:Path = "$env:LOCALAPPDATA\node-portable\node-v26.14.0-win-x64;$env:Path"`
> (or install Node.js LTS normally from nodejs.org).

## Where to put your files

All media lives in `public/`. Use these exact names and the site picks the files up automatically.
Until a file exists, an elegant placeholder is shown instead.

| What | Put it here | Notes |
|---|---|---|
| **Professional photo** | `public/media/profile/aminat.jpg` | `.webp`, `.jpg`, `.jpeg` or `.png` all work. A portrait (4:5) of at least 1000 px tall is ideal. The image is cropped, never stretched. To move the crop, change `photo.focus` in `src/content/profile.ts` (e.g. `"50% 15%"` shows more of the top). |
| **Video pitch** | `public/media/video/meet-aminat.mp4` | Optional extra: `meet-aminat.webm`. It never autoplays. |
| **Video thumbnail** | `public/media/video/meet-aminat-poster.jpg` | Shown before the video plays. 16:9, e.g. 1280×720. |
| **Video captions** | `public/media/video/meet-aminat.vtt` | Optional, WebVTT format. |
| **Video transcript** | `src/content/profile.ts` → `video.transcript` | One paragraph per string. Hidden while empty. |
| **CV** | `public/cv/Adenuga-Aminat-Aderonke-CV.pdf` | Currently your *GET Energy Intern CV* (Nov 2026). Replace the file and keep the name. |
| **Project screenshots** | `public/media/projects/<project>/` | Then list them in `src/content/projects.ts` under `screenshots`. WebP or PNG, around 1600 px wide. |
| **Certificates** | `public/media/certificates/` | Then set `file`, `credentialId` and `verifyUrl` in `src/content/credentials.ts`. |

While running `npm run dev`, the hero and video areas also show a **Dev preview** button. It lets you try a photo or video before adding it. The preview is not saved, and visitors never see the button.

## Where to edit the words

Everything is in `src/content/`:

| File | Contains |
|---|---|
| `profile.ts` | Name, headline, intro, highlights, biography (who/why), contact details, social links, media paths |
| `projects.ts` | The four projects, their plain-English summaries (`simple`), evidence metrics, portfolio-wide statistics and the problem-solving method |
| `career.ts` | Experience & leadership timeline, education |
| `research.ts` | Publications, conference papers and ongoing research (add `link` when a DOI or URL exists) |
| `credentials.ts` | Certifications, achievements and the three next certifications (Energy & Industry Readiness) |
| `skills.ts` | What I Bring, skill groups and levels, How I Can Contribute |

### Energy & Industry Readiness
`nextCertifications` in `credentials.ts` lists three free certifications, all **Planned**.
When you enrol, change one to `"In Progress"`. When you finish, change it to `"Completed"` and add `date`, `credentialId`, `verifyUrl` and `file`.
Once it is complete you can also copy it into the `certifications` list above it.

### Accuracy rule
Every metric in `projects.ts` comes from the project's own README, notebook or pytest records (as of 4 Dec 2026).
When a project changes, update the number. Never add one you can't show evidence for.
Mark demonstration-data numbers with `synthetic: true`.

## Project case studies
Each project opens a detailed case study: Problem → Approach → What I built → Evidence.
Each one has a shareable link, e.g. `/?project=fluidiq`, `/?project=turbineiq`, `/?project=logintel`, `/?project=chemwise`.
To add a project, copy one block in `projects.ts`, give it a new `slug`, and put its screenshots in `public/media/projects/<slug>/`.

## Deploying (when you are ready)
`npm run build` creates a static `dist/` folder. You can host it free on Netlify, Vercel, Cloudflare Pages or GitHub Pages.
After deploying, set `og:url` in `index.html` and make `og:image` an absolute URL.
