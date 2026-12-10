# Rajnandini Cup – Official Website

Static website for the Rajnandini Cup tennis-ball cricket tournament, organised by Rajnandini Sporting Club, Burdwan.

Built with Next.js and exported as plain HTML/CSS/JS. There is no server, database or admin panel, so there is nothing to maintain, patch or pay for beyond hosting.

---

## 1. Run it on your computer

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

## 2. Publish

```bash
npm run build      # creates the "out" folder
```

Upload **the contents of `out/`** to any web host:

- **Vercel** (free): import the project, keep the default settings. Every change you push is published automatically.
- **Netlify** (free): build command `npm run build`, publish directory `out`.
- **cPanel / GoDaddy / Hostinger**: upload everything inside `out/` to `public_html`.

---

## 3. Everyday edits (no coding needed)

All text, numbers, dates and links live in one file:

```
src/content/site.ts
```

Each value has a note above it. Change it, save, then build and publish again.

| What you want to change | Where in `site.ts` |
| --- | --- |
| Season dates (enables countdown and the automatic LIVE badge) | `season.startDate`, `season.endDate` |
| Live stream | `live.youtubePlaylistUrl` |
| WhatsApp / phone / email | `contact` |
| Facebook, Instagram, YouTube | `social` |
| Prize money | `prizes` |
| Teams for the season | `teams` |
| Past winners | `champions` |
| Guests and legends | `legends`, `stars` |
| Team entry wording and fee | `teamEntry` |
| Questions and answers | `faq` |

Leave a value empty (`""`) to hide it on the site.

### How the live season works

Once `season.startDate` and `season.endDate` are filled in, the site changes by itself, with no extra work on match days:

- **Before the season:** countdown to the first ball.
- **During the season:** "Live now" badges and a floating "Watch" button, linked to the YouTube playlist.
- **After the season:** "Season concluded, watch the replays".

Add each live stream to the same YouTube playlist, and the website always shows the latest one.

---

## 4. Photos and logos

Drop image files into these folders, then build again. No code changes are needed.

| Folder / file | Used for |
| --- | --- |
| `public/images/logo.png` (or `.svg` / `.webp`) | Header and footer logo |
| `public/images/hero.png` | Big image on the home page (a player cut-out with a transparent background looks best) |
| `public/images/about.jpg` | Photo on the About page |
| `public/images/og.jpg` | Preview image when the link is shared on WhatsApp / Facebook (1200×630) |
| `public/images/favicon.png` | Browser tab icon |
| `public/gallery/` | Gallery photos. Make sub-folders to create albums, e.g. `public/gallery/2025-finals-night/` |
| `public/sponsors/` | Sponsor logos (shown on the home page) |

Tips:

- Resize photos to about 1600 px wide before adding them. This keeps the site fast on mobile data.
- File names become captions: `virender-sehwag-at-the-final.jpg` shows as "Virender Sehwag At The Final".
- Numbers at the start of a file or folder name set the order and are hidden: `01-opening.jpg`, `02-final.jpg`.

---

## 5. Project structure

```
src/
  content/site.ts      all website content
  app/                 pages: home, matches, about, gallery, contact
  components/          header, footer, countdown, gallery, contact form
  lib/                 helpers for dates, links and images
public/                images, gallery, sponsors
```

## 6. Before going live

- Set `url` in `site.ts` to the final domain.
- Fill in `contact.whatsapp`. Team entry and the contact form send messages to this number.
- Add the logo and at least a few gallery photos.
- Check the map pin on the Contact page. Adjust `venue.mapQuery` if needed.
