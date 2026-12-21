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
components/     reusable pieces (ThemeToggle, cards, badges)
public/         images and other static files
```

## How to add a project

Coming in piece 2: every project will live in `data/projects.json`, so adding one means editing one file.
