## Project rules
- Site is a single page (`src/routes/index.tsx`) composed of section components in `src/components/lumivex/`; nav uses `#section` anchors because the owner asked for one scrolling page.
- Shared nav items and studio contact details live in `src/components/lumivex/data.ts` so every menu and footer stays in sync.
- Scroll-in animation uses the `Reveal` component + `reveal` utility in `src/styles.css`; reuse it for new images/cards.
