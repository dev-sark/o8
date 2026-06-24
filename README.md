# O8 Media

Cinematic videography site for **O8 Media** (Ghana). The design from
`O8 Media split design.html` is scaffolded into a real app:

- **client/** — React 18 + TypeScript + Vite
- **server/** — Express + TypeScript + Resend (booking emails) + Cloudinary
  (owner-only media uploads)

## Structure

```
o8/
├── client/                 React + Vite frontend
│   └── src/
│       ├── config.ts        site config (hero layout, accent, reel URL, contact)
│       ├── data/content.ts  services, gallery items, form options
│       ├── lib/reel.ts      reel URL → embeddable source
│       └── components/       Nav, Hero (Cinematic + Split), Marquee,
│                             Services, Portfolio, About, Booking, Footer,
│                             ReelLightbox, ImageSlot
└── server/                 Express API
    └── src/
        ├── index.ts         app + CORS + /api/health
        ├── routes/bookings.ts  POST /api/bookings (validate → email)
        └── mailer.ts        nodemailer transport
```

## Getting started

```bash
# from the repo root — installs both client and server
npm run install:all

# configure the API (email). Without SMTP creds the server just logs bookings.
cp server/.env.example server/.env   # then edit server/.env

# run client (5173) + server (3001) together
npm run dev
```

Open http://localhost:5173. The Vite dev server proxies `/api/*` to the
Express server on port 3001, so no CORS setup is needed in development.

## Customizing

Most of the site is driven by config — no component edits needed:

- **`client/src/config.ts`** — switch `heroLayout` between `"Split"` and
  `"Cinematic"`, change `accentColor`, set the `reelUrl` (YouTube / Vimeo /
  Google Drive / Instagram / direct `.mp4`), toggle `letterbox` / `showStats`,
  and update phone / email / socials.
- **`client/src/data/content.ts`** — edit the services, portfolio grid, and
  booking-form service options.
- **Images** — the portfolio/hero/about use `<ImageSlot>` placeholders. Pass a
  `src` (e.g. add `src` to gallery items in `content.ts`) to fill them.

## Booking email

`POST /api/bookings` validates `{ name, phone, service }` (plus optional
`email`, `date`, `location`, `message`) and emails the request via
[Resend](https://resend.com).

- Create an API key at https://resend.com/api-keys and set `RESEND_API_KEY` in
  `server/.env`, plus `BOOKING_TO` (recipient) and `BOOKING_FROM`.
- `BOOKING_FROM` must be on a domain you've verified in Resend. For quick
  testing use `O8 Media <onboarding@resend.dev>` — it only delivers to your own
  Resend account email.
- If `RESEND_API_KEY` is not set, submissions are logged to the server console
  so the flow still works locally.

## Owner media manager (`/admin`)

The site owner — and only the owner — can upload the photos/videos shown on the
page. Everything is gated behind a single password, and files are stored on
Cloudinary.

**Setup** (in `server/.env`):

```
ADMIN_PASSWORD=a-long-private-password      # the owner's login
JWT_SECRET=a-long-random-string             # signs the login session
CLOUDINARY_CLOUD_NAME=...                    # from cloudinary.com/console
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
```

**Use it:**

1. Go to **http://localhost:5173/admin** (or `/admin` on the live site).
2. Enter the password → the Media Manager opens.
3. For any slot — **hero**, the **8 gallery** items, the **about portrait** —
   click **Upload** and pick an image or video. Videos autoplay muted & looped.
   **Replace** swaps it; **Remove** clears it (and deletes it from Cloudinary).
4. Set the **Showreel link** (YouTube / Vimeo / Drive / Instagram / direct mp4)
   for the "Watch the Reel" lightbox.

Changes are live immediately — the public page reads assignments from
`GET /api/media`. Until the owner uploads something, the in-code placeholders
show. Login sessions last 7 days (a signed JWT in the browser's localStorage).

> Notes: without `ADMIN_PASSWORD` the `/admin` panel is disabled; without the
> `CLOUDINARY_*` keys, login works but uploads return an error. Uploads are
> capped at 100 MB (Cloudinary's free-tier video limit). Slot assignments are
> stored server-side in `server/data/media.json`.

## Build

```bash
npm run build      # client → client/dist, server → server/dist
npm run typecheck  # type-check both packages
```

Serve `client/dist` as static files and run `node server/dist/index.js` for
the API in production.
