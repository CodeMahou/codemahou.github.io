# Code Mahou — Official Studio Website (`codemahou.github.io`)

Official portfolio, app landing pages, privacy policies, deep-link handlers, and Windows companion downloads for **Code Mahou Studio**.

## Project Structure

```text
codemahou.github.io/
├── index.html                  # Studio homepage (cinematic splash + portfolio + legal hub)
├── apps.json                   # Studio app catalog & in-app cross-promotion feed (JSON)
├── app-ads.txt                 # AdMob verification file
├── robots.txt                  # Search crawler rules
├── .nojekyll                   # Disable Jekyll processing on GitHub Pages
├── .well-known/
│   └── assetlinks.json         # Android App Links verification
├── apps/
│   └── <slug>/
│       ├── index.html          # Canonical landing page for each app (10 apps)
│       └── app.js              # Colocated EN/AR translations & deep-link logic
├── privacy/
│   └── <slug>.html             # Canonical bilingual privacy policy for each app (10 policies)
├── css/
│   ├── main.css                # Homepage layout, themes, navbar, hero, cards, footer
│   ├── splash.css              # Cinematic intro splash & Arcane Starlight Seal styles
│   ├── app-showcase.css        # Shared themeable CSS + Screenshot Lightbox (DoseMint, Cairo Metro Guide, Japandizer, Kiosk)
│   ├── app-landing.css         # Shared themeable CSS with Dark/Light mode (Autobis, El-Komi, MAL, Memory Cards, Score Memory, WiMeCo)
│   └── privacy.css             # Shared themeable CSS for all 10 privacy policy pages
├── js/
│   ├── apps-data.js            # APPS_CONFIG catalog rendered on the homepage
│   ├── i18n-home.js            # EN / AR translations for the homepage
│   ├── splash.js               # Splash intro & audio-unlock gate controller
│   ├── main.js                 # Homepage rendering, filters, language/theme toggles, copy toast
│   └── app-page.js             # Shared EN / AR switcher, Dark/Light theme toggle & Screenshot Lightbox
├── assets/
│   ├── *-icon.png              # Canonical app icons (also referenced by live Android apps)
│   ├── logo-main.png           # Studio emblem (EN)
│   ├── logo-jp.png             # Studio emblem (JP hover morph)
│   ├── featured-cover.png      # Studio cover banner
│   ├── favicon.svg             # Site favicon
│   ├── apps/<name>/            # Store feature graphics & screenshots (.webp)
│   └── videos/                 # Splash intro video (1080p60 MP4 / WebM)
├── downloads/
│   └── WiMeCo-Windows.zip      # WiMeCo Windows companion installer archive
├── join/
│   └── index.html              # Royal Memory Cards QR / deep-link join handler
└── README.md                   # Project documentation & URL reference
```

## Published Applications

| App | Package ID | Canonical Page | Privacy Policy | Google Play |
| :--- | :--- | :--- | :--- | :--- |
| **DoseMint** | `com.codemahou.dosemint` | [`/apps/dosemint/`](./apps/dosemint/) | [`/privacy/dosemint.html`](./privacy/dosemint.html) | [Play Store](https://play.google.com/store/apps/details?id=com.codemahou.dosemint) |
| **Cairo Metro Guide** | `com.codemahou.cairometroguide` | [`/apps/cairo-metro-guide/`](./apps/cairo-metro-guide/) | [`/privacy/cairo-metro-guide.html`](./privacy/cairo-metro-guide.html) | [Play Store](https://play.google.com/store/apps/details?id=com.codemahou.cairometroguide) |
| **Japandizer** | `com.codemahou.japandizer` | [`/apps/japandizer/`](./apps/japandizer/) | [`/privacy/japandizer.html`](./privacy/japandizer.html) | [Play Store](https://play.google.com/store/apps/details?id=com.codemahou.japandizer) |
| **MAL Random Anime** | `com.codemahou.malrandomanime` | [`/apps/mal-random-anime/`](./apps/mal-random-anime/) | [`/privacy/mal-random-anime.html`](./privacy/mal-random-anime.html) | [Play Store](https://play.google.com/store/apps/details?id=com.codemahou.malrandomanime) |
| **WiMeCo** | `com.codemahou.wimico` | [`/apps/wimeco/`](./apps/wimeco/) | [`/privacy/wimeco.html`](./privacy/wimeco.html) | [Play Store](https://play.google.com/store/apps/details?id=com.codemahou.wimico) |
| **Autobis Complete** | `com.codemahou.autobis_complete` | [`/apps/autobis-complete/`](./apps/autobis-complete/) | [`/privacy/autobis-complete.html`](./privacy/autobis-complete.html) | [Play Store](https://play.google.com/store/apps/details?id=com.codemahou.autobis_complete) |
| **Score Memory** | `com.codemahou.score_memory` | [`/apps/score-memory/`](./apps/score-memory/) | [`/privacy/score-memory.html`](./privacy/score-memory.html) | [Play Store](https://play.google.com/store/apps/details?id=com.codemahou.score_memory) |
| **Royal Memory Cards** | `com.codemahou.memorycards` | [`/apps/memory-cards/`](./apps/memory-cards/) | [`/privacy/memory-cards.html`](./privacy/memory-cards.html) | [Play Store](https://play.google.com/store/apps/details?id=com.codemahou.memorycards) |
| **Kiosk** | `com.codemahou.kiosk` | [`/apps/kiosk/`](./apps/kiosk/) | [`/privacy/kiosk.html`](./privacy/kiosk.html) | [Play Store](https://play.google.com/store/apps/details?id=com.codemahou.kiosk) |
| **El-Komi** | `com.codemahou.elkomi` | [`/apps/el-komi/`](./apps/el-komi/) | [`/privacy/el-komi.html`](./privacy/el-komi.html) | [Play Store](https://play.google.com/store/apps/details?id=com.codemahou.elkomi) |

## Shared Modules

- **`js/app-page.js`**: Common EN/AR switcher (`localStorage` key `codemahou_lang`), Dark/Light theme toggle (`codemahou_theme`), and accessible Screenshot Lightbox (keyboard & prev/next navigation) used by all 10 app landing pages.
- **`css/app-showcase.css`**: Shared design system and Screenshot Lightbox styles for screenshot showcase pages (`dosemint`, `cairo-metro-guide`, `japandizer`, `kiosk`) using `body[data-app="<slug>"]` accent variables.
- **`css/app-landing.css`**: Shared Dark/Light themeable stylesheet for the remaining 6 app landing pages (`autobis-complete`, `el-komi`, `mal-random-anime`, `memory-cards`, `score-memory`, `wimeco`) using `body[data-app="<slug>"]` tokens.
- **`css/privacy.css`**: Shared bilingual legal document layout using `body[data-app="<slug>"]` theme overrides.
- **`apps.json`**: Icon URLs intentionally stay at `https://codemahou.github.io/assets/*-icon.png` for live app compatibility, while `page_url` and `privacy_url` point to canonical `/apps/` and `/privacy/` routes.
