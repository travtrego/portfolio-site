# portfolio-site

A personal portfolio built with Next.js and Tailwind CSS, presenting selected AI, data science and software projects alongside coursework and personal interests.

## Editing content

Project and biography content lives in [`lib/content.ts`](./lib/content.ts).

- `site.name` / `site.tagline` — your name and one-line intro
- `site.about` — why you're getting into AI, analytics, and development
- `site.bio` — your military background and recovery story
- `site.photos` — points at image files in `public/photos/`
- The project collections contain project names, descriptions, links, tags, and images; their order determines which projects appear first.

## Adding lifting or vacation videos

Edit [`lib/media.ts`](./lib/media.ts). The `liftingVideos` and `vacationVideos` arrays are intentionally empty. Add an entry only after deciding to make the clip public on this portfolio. For example:

```ts
{ youtubeId: "VIDEO_ID_HERE", title: "Your clip title", caption: "Optional caption" }
```

Replace the placeholder with the 11-character YouTube video ID. A lifting entry may also include `lifting: { lift, weight, date }` with the actual record details. Videos use a responsive, privacy-enhanced YouTube embed. Empty collections load no external players.

## Adding photos

Drop image files into `public/photos/` (e.g. `photo-1.jpg`, `photo-2.jpg`) and reference them in `site.photos` in `lib/content.ts`.

## Local development

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Deploying

This is a standard Next.js app — deploys to [Vercel](https://vercel.com/new) with zero config. Import the repo, and it will build and deploy automatically on every push.
