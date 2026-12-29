<p align="center">
  <a href="https://ankitjigs.github.io/lyrical-website/"><img src="public/icon.png" width="88" height="88" alt="Lyrical" /></a>
</p>

<h1 align="center">Lyrical for YouTube</h1>

<p align="center">
  <strong>Every word. In perfect sync.</strong><br />
  Follow synced lyrics beside a YouTube video, read a translation or sing along in karaoke mode.
</p>

<p align="center">
  <a href="https://ankitjigs.github.io/lyrical-website/"><strong>Try the demo</strong></a> ·
  <a href="https://ankitjigs.github.io/lyrical-website/#tour"><strong>Explore the product tour</strong></a> ·
  <a href="https://ankitjigs.github.io/lyrical-website/#themes"><strong>Make a theme</strong></a>
</p>

Lyrical is a browser extension I’m building as a personal project. This repository contains the **public preview website**. The [extension repository](https://github.com/Ankitjigs/Lyrical) is private, and the extension isn’t available to install yet.

## Explore Lyrical

<p align="center">
  <a href="public/tour/classic-compact.webp"><img src="public/tour/classic-compact.webp" width="43%" alt="Classic panel with the source picker, language toggles and timing controls visible" /></a>&nbsp;&nbsp;
  <a href="public/tour/immersive-compact.webp"><img src="public/tour/immersive-compact.webp" width="43%" alt="Immersive panel with the same lyrics over a backdrop drawn from the cover art" /></a>
</p>

**Classic** keeps the controls visible. **Immersive** reveals them when you hover over the track header or focus it with the keyboard. Try either layout in the sidebar or floating over the video.

- **Replay a line.** Press play in the [silent demo](https://ankitjigs.github.io/lyrical-website/), then click a lyric to jump to that moment. Switch between word and line timing to see how the highlight changes.
- **Read along in another language.** Turn on Romanization and Translation together to see the Japanese original, its pronunciation in Latin letters and the English meaning.
- **Try karaoke.** In the [showcase](https://ankitjigs.github.io/lyrical-website/#showcase), compare the Classic, Subtitle card and Glass card overlays. Adjust the size, position and motion of the words.
- **Make a palette.** Pick a preset or choose artwork from your device. The [theme playground](https://ankitjigs.github.io/lyrical-website/#themes) samples colors locally and lets you save a JSON theme.

The [product tour](https://ankitjigs.github.io/lyrical-website/#tour) includes 37 screenshots captured from the extension, including Mini Companion, the collapsed panel and settings dialogs. The demo uses original sample lyrics and runs without signing in or contacting lyrics providers.

## Run the website locally

The site uses Astro, React, Tailwind CSS and MDX. Use Node.js 24 LTS and npm.

```sh
git clone https://github.com/Ankitjigs/lyrical-website.git
cd lyrical-website
npm ci
npm run dev
```

Run `npm run check`, `npm run build` and `npm test` in that order to verify the production build. Use `npm run preview` to open it locally.

## Publishing

GitHub Actions checks pull requests and deploys successful builds of `main` to GitHub Pages under `/lyrical-website/`. Only the static files in `dist/` are deployed. Keep extension packages and source archives out of this repository.

## Maintaining the preview

- Update the preview notes in `src/pages/changelog.mdx` and the data disclosures in `src/pages/privacy.mdx` as the project changes.
- The demo uses a silent 36-second animation with one original guide lyric every three seconds. Timing, theme data and the JSON export live in `src/lib/track.ts`. The language and panel samples illustrate the extension locally. They do not fetch external lyrics.
- The product tour uses WebP captures in `public/tour/`, listed in `src/lib/tour.ts`. These are static screenshots from Lyrical 2.0.0. Refresh them when the extension UI changes. Use the built 580 × 580 popup with empty storage and the English catalog. For panel views, render the extension’s actual panel and Mini Companion with the Afterglow sample, Aurora theme and a playback time of 13.4 seconds. Keep sample source labels separate from live provider lookups.
- The interactive website demo shares its clock across previews. It illustrates timing, appearance and karaoke controls without playing or filtering audio. The immersive views use Lyrical’s CSS fallback animations.

## License

The website code is licensed under [GPL-3.0-only](LICENSE). Font and component notices are in [public/](public/). The Lyrical logo and product identity belong to the project.
