# A Special Friendship Day Gift for Pinky ❤️

A premium, interactive, story-driven Friendship Day website — password-protected,
built for one person, with scroll-triggered animations from start to finish.

## What's inside

- **18 sections**, in order: Loading Screen → Password Screen → Hero → Friendship
  Day Banner → Secret Notification → Typing Letter → Why You're Special →
  Timeline → Memory Gallery → Music Player → Love Letter (envelope) → Tamil
  Poem → Gift Box → Counters → Fireworks Celebration → Final Wish → Back to
  Top → Footer.
- Dark glassmorphism theme in pink / blue / purple, floating hearts, glow
  orbs, animated gradients, custom cursor with a heart trail.
- Smooth scrolling via **Lenis**, scroll reveals via **GSAP + ScrollTrigger**,
  card tilt via **Vanilla Tilt**, confetti via **canvas-confetti**, ambient
  background via **particles.js**, hero subheading via **Typed.js**.
- Your five uploaded photos are already placed in the Memory Gallery
  (`assets/photos/photo1.jpeg` … `photo5.jpeg`).
- Password to unlock the site: **pinky** (case-insensitive).

## About the music

The site includes a fully-working floating music player UI, wired up to
play/pause/mute/seek an audio file at:

```
assets/music/nambiye.mp3
```

**That audio file is not included** — song audio is copyrighted, so it can't
be generated or bundled here. To finish the music player:

1. Get a legally-obtained copy of the "Nambiye" track (e.g. export it from a
   music app you're subscribed to, or use a track you own).
2. Save it as `assets/music/nambiye.mp3` in this project.
3. Reload the site — the player will pick it up automatically.

Until that file exists, the player UI still works, it just won't produce
sound.

## Folder structure

```
friendship-day/
├── index.html
├── css/
│   ├── style.css
│   ├── animations.css
│   └── responsive.css
├── js/
│   ├── main.js        → loading, password gate, cursor, particles, GSAP reveals,
│   │                     notification, envelope, gift box, fireworks, back-to-top
│   ├── gallery.js      → polaroid memory gallery
│   ├── typing.js       → letter typing animation
│   ├── music.js        → floating music player
│   └── countdown.js    → animated counters
├── assets/
│   ├── photos/         → photo1.jpeg … photo5.jpeg (your uploaded memories)
│   ├── music/          → put nambiye.mp3 here (see above)
│   ├── icons/
│   ├── lottie/
│   └── fonts/
└── README.md
```

## Running it locally

No build step needed — it's plain HTML/CSS/JS. Any static server works:

```bash
cd friendship-day
python3 -m http.server 8080
# then open http://localhost:8080
```

(Opening `index.html` directly by double-clicking also works in most
browsers, though a local server is recommended so the audio/photo `fetch`
paths behave consistently.)

## Deploying to Vercel

**Option A — Vercel CLI**

```bash
npm i -g vercel
cd friendship-day
vercel
```

Follow the prompts (link/create a project, accept the defaults — this is a
static site, so no build command or output directory overrides are needed).
Run `vercel --prod` when you're ready to publish.

**Option B — Vercel dashboard**

1. Push this folder to a GitHub/GitLab/Bitbucket repo.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Framework preset: **Other** (static site). Leave build command empty.
4. Deploy.

**Option C — Drag and drop**

Go to [vercel.com/new](https://vercel.com/new) and drag the `friendship-day`
folder into the browser upload area.

## Customizing

- **Change the password:** edit `CORRECT_PASSWORD` in `js/main.js`.
- **Swap or reorder photos:** replace files in `assets/photos/` (keep the
  same filenames, or update the `src` attributes in `index.html`).
- **Edit any text:** all copy lives directly in `index.html`, section by
  section, in plain English (and Tamil for the poem section).
- **Colors:** all theme colors are CSS variables at the top of
  `css/style.css` (`--pink`, `--blue`, `--purple`, etc.) — change once,
  updates everywhere.

---

Made with ❤️ by Bharath, for Pinky.
