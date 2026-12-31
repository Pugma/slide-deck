# slide-deck

A personal slide deck tool built with Astro.

Use the Node.js version pinned in mise.toml for native Temporal support.
Run `mise exec -- pnpm install --frozen-lockfile` and `mise exec -- pnpm test`.

The default input directory is `slides/`. To build the public examples
without local presentations, run `SLIDES_DIR=fixtures mise exec -- pnpm build`.
