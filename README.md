# lolomoi

> A bubble-bound reverie staged in three acts and nine rooms.

A 1930s art-deco / Edward Gorey / film-noir take on the Bubble Bobble formula. Three peculiar souls — Widow Eloise, Mr. Augustus Brine, and Little Ink — pursue clockwork goons through a salon called the Bublé.

**Live at** → [lolomoi.com](https://lolomoi.com)

---

## What's in the box

| Path | What it is |
|---|---|
| `index.html` | Playbill cover — landing page |
| `play.html` | The game itself |
| `cast.html` | Character bios with animated Gorey portraits |
| `about.html` | Lore, house rules, credits |
| `404.html` | In-world "misfiled" page |
| `site/` | Shared CSS, JS, and game assets (sprites, characters, engine) |
| `vercel.json` | Clean-URL config for production |
| `favicon.svg` | Deco compass mark |

The site is fully static — no build step, no server. Just open `index.html` to develop.

## Tech

- Vanilla HTML + CSS for marketing pages
- React 18 + Babel-in-browser for the game and animated character portraits
- Custom SVG sprites for all characters (Gorey-style cross-hatching)
- Pure CSS animations and transforms — no game framework

## Game mechanics

Standard Bubble Bobble vocabulary, restaged in art deco:

- **Move** with arrows · **Jump** with up · **Blow** with space
- Bubbles drift upward; you can **stand on them** as platforms
- **Three special bubbles** — Tesla (sideways crackle), Ember (fire on floor), Champagne (downstream flood)
- **Chain combos** — pop multiple bubbles within ~1s for escalating points; eight in a row is an *Encore*
- **EXTEND letters** — collect E·N·C·O·R·E for a bonus life

Three acts, nine rooms total.

## Deploying to Vercel

Push to a Git repo, then:

1. [vercel.com/new](https://vercel.com/new) → Import this repo
2. Vercel auto-detects as static — no build settings needed
3. Add `lolomoi.com` in Project → Settings → Domains
4. Follow Vercel's DNS instructions (or set up the domain there if it isn't already)

Or just drag the project folder to [vercel.com/new](https://vercel.com/new) for an instant deploy.

## Local dev

Open `index.html` directly in a browser, or serve the folder:

```bash
npx serve .
# or
python3 -m http.server 3000
```

## Credits

Inspired by Edward Gorey, Bubble Bobble, and the entire art-deco century.

Powered by [Phronema Labs](https://phronemalabs.com).
