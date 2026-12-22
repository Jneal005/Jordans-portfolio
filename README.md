# Jordan's Portfolio

My portfolio site: a card for every software project I'm building, each with its own page.

Built with Next.js (App Router) and Tailwind CSS, deployed on Vercel.

## Run it locally

You need Node.js 20.9 or newer (`node -v` to check).

```bash
npm install     # first time only: downloads the dependencies
npm run dev     # starts the site at http://localhost:3000
```

Edit any file and save; the browser updates on its own. Press `Ctrl + C` in the terminal to stop.

Other commands:

```bash
npm run build   # makes the production version (catches errors before deploying)
npm run lint    # checks the code for common mistakes
```

## Where things live

```
app/            every folder is a URL (app/about/page.tsx -> /about)
  layout.tsx    wraps every page: fonts, theme setup
  globals.css   colors for light and dark mode
components/     reusable pieces (Header, ThemeToggle, ProjectCard, badges)
data/           projects.json: all project info
lib/            projects.ts: reads projects.json for the pages
public/         images and other static files
```

## How to add a project

Every project lives in `data/projects.json`. To add one, copy an existing entry, paste it at the end of the list (mind the comma between entries) and change the fields:

- `slug`: the URL, lowercase-with-dashes (`/projects/my-new-app`)
- `status`: `"Idea"`, `"In progress"`, `"MVP"`, `"Live"`, or `null`
- `tags`: any of `"Web"`, `"Mobile"`, `"Automation"`, `"Trading"`, `"Games"`
- `order`: lower numbers show first
- `screenshots`: put images in `public/images/projects/` and list them like `{ "src": "/images/projects/n-charge-1.png", "alt": "Booking screen" }`

Anything left as `null` or `[]` shows a dashed **[NEEDS ...]** box on the site.
