# Rajnandini Cup – Official Website

Website for the Rajnandini Cup tennis-ball cricket tournament, organised by Rajnandini Sporting Club, Burdwan.

Built with Next.js and hosted on Vercel. All pages are pre-built static pages. The only server parts are a small admin page for the live match link (`/admin`) and the API behind it. There is no database: the link is stored as one small file in Vercel Blob.

---

## 1. Run it on your computer

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

## 2. Publish (Vercel)

Every change pushed to GitHub is published automatically. One-time setup in the Vercel project:

1. **Settings → Build and Deployment:** Framework Preset **Next.js**, with no Output Directory override.
2. **Storage → Create → Blob:** create a store (Private) and connect it to this project. This adds `BLOB_READ_WRITE_TOKEN` by itself.
3. **Settings → Environment Variables:** add `ADMIN_PASSWORD` with a strong password.
4. Redeploy.

Check the build on your computer with `npm run build`.

## Live match link (admin)

1. Open `https://<your-domain>/admin/` and log in with `ADMIN_PASSWORD`.
2. Paste the live link for the next match and press **Save link**. It replaces the previous link.
3. The video card, the floating "Watch" button and the countdown's Watch button open this link within a minute.

Change `ADMIN_PASSWORD` in Vercel (then redeploy) to change the password. This also logs everyone out.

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
| Live stream | Use `/admin` (above). `live.youtubePlaylistUrl` is only a fallback |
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
- **During the season:** "Live now" badges and a floating "Watch" button, linked to the live link set in `/admin`.
- **After the season:** "Season concluded, watch the replays".

Before each match, set that match's live link in `/admin`.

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
| `public/images/live-bg.jpg` | Background photo of the live stream video card |
| `public/gallery/` | Gallery photos. Make sub-folders to create albums, e.g. `public/gallery/2025-finals-night/` |
| `public/sponsors/` | Sponsor logos (shown on the home page) |

Tips:

- Resize photos to about 1600 px wide before adding them. This keeps the site fast on mobile data.
- File names become captions: `virender-sehwag-at-the-final.jpg` shows as "Virender Sehwag At The Final". Camera and WhatsApp names (`IMG_1234.jpg`, `WhatsApp Image ...`) get no caption.
- Numbers at the start of a file or folder name set the order and are hidden: `01-opening.jpg`, `02-final.jpg`.

---

## 5. Project structure

```
src/
  content/site.ts      all website content
  app/                 pages: home, matches, about, gallery, contact, admin
  app/api/             live link API (public read, admin login and save)
  components/          header, footer, countdown, gallery, contact form
  lib/                 helpers for dates, links, images, live link storage and admin login
public/                images, gallery, sponsors
```

## 6. Before going live

- Set `url` in `site.ts` to the final domain.
- Fill in `contact.whatsapp`. Team entry and the contact form send messages to this number.
- Add the logo and at least a few gallery photos.
- Check the map pin on the Contact page. Adjust `venue.mapQuery` if needed.
