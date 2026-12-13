# 🎮 PlayTV Hub

A minimal, clean, dependency-free website for free browser games, live TV
channels, and free movies & music. Sister site to FreeTools Hub.

## How to open it

Double-click **`index.html`** — no server, no install. (The games/channels
themselves need internet.)

Optional local server (from this folder):

```powershell
py -m http.server 8000
# then open http://localhost:8000
```

## Features

- 🚀 Hero banner with live search + “Surprise me”
- 🔍 Live search across names, descriptions, tags and “best for”
- 🗂️ Category filters: Browser Games, Live TV, Movies & Music
- 🆓 “Truly 100% free” filter (Spotify Free is labelled “Free tier”)
- ⭐ Favourites (saved in your browser with localStorage)
- 🎲 Detail pop-ups, sort options, quick-pick panels
- ☀️🌙 Light / dark theme toggle · 📱 responsive · ♿ keyboard accessible

## Structure

```text
playtv-hub/
├── index.html          # page, hero, filters, panels
├── assets/
│   ├── style.css       # minimal & clean styling (dark + light)
│   └── app.js          # catalogue data + search/filter/favourite logic
└── README.md
```

## Adding a game / channel / site

Add one object to the `TOOLS` array in `assets/app.js`:

```js
{n:"My Site", u:"https://official-site", c:"Browser Games", t:"Online", p:"free", i:"🛠️", o:0,
 d:"One-sentence description.", tags:["tag1","tag2"],
 plat:"Web browser", best:"What it's best for"}
```

`c` must be `"Browser Games"`, `"Live TV"` or `"Movies & Music"`.
`p:"free"` = truly 100% free · `p:"tier"` = free tier/freemium.
