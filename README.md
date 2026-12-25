# with-pablo

The code behind [with-pablo.com](https://www.with-pablo.com/), my personal
page. It is a static site built with [Astro](https://astro.build) and
[Tailwind CSS](https://tailwindcss.com).

## Run it

It needs [Bun](https://bun.sh), at the version in `package.json`.

```bash
bun install
bun run dev
```

| Command                           | What it does                                |
| --------------------------------- | ------------------------------------------- |
| `bun run dev`                     | Development server on http://localhost:4321 |
| `bun run build`                   | Builds the site into `dist/`                |
| `bun run preview`                 | Serves `dist/`                              |
| `bun run test`                    | Checks the built pages; run `build` first   |
| `bun run check`, `lint`, `format` | Types, ESLint, Prettier                     |

## Where things are

- `src/pages/`: one file per page.
- `src/data/`: what the pages show (who I am, work experience, projects, menu).
- `src/components/`, `src/layouts/`: the pieces pages are made of.
- `src/assets/`: images, resized and converted at build time.
- `ops/`: what runs on the server; [docs/server.md](docs/server.md) explains it.

Pages are built as `about.html` and served at `/about`, so the web server has
to try a path with `.html` added: `ops/with-pablo.caddy` does it.

## Where it runs

On a server of my own, as files served by Caddy. Merging to `main` deploys.
[docs/server.md](docs/server.md) has the details.
