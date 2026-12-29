<p align="center">
  <a href="https://ankitjigs.github.io/lyrical-website/"><img src="docs/images/lyrical-banner.webp" width="100%" alt="Lyrical for YouTube. Every word. In sync. The Classic lyrics panel beside a purple sunset and a waveform reflected on a lake." /></a>
</p>

<h1 align="center">Lyrical for YouTube</h1>

<p align="center">
  Follow synced lyrics beside a YouTube video, read a translation or sing along in karaoke mode.
</p>

<p align="center">
  <a href="https://ankitjigs.github.io/lyrical-website/"><strong>Try the demo</strong></a> ·
  <a href="https://ankitjigs.github.io/lyrical-website/#tour"><strong>Explore the product tour</strong></a> ·
  <a href="https://ankitjigs.github.io/lyrical-website/#themes"><strong>Make a theme</strong></a>
</p>

Lyrical is an independent personal project in development. This repository contains the **public preview website**. The [browser extension](https://github.com/Ankitjigs/Lyrical) is private. There’s no public download or browser store listing.

Select **Play demo** to follow *Afterglow*, a fictional track with original English lyrics. The silent 36-second preview shares playback across the panel, karaoke and theme sections. Source labels and vocal controls illustrate the interface. The demo does not retrieve songs, fetch lyrics from providers or process audio.

## Explore Lyrical

<p align="center">
  <a href="public/tour/classic-compact.webp"><img src="public/tour/classic-compact.webp" width="43%" alt="Classic panel with the source picker, language toggles and timing controls visible" /></a>&nbsp;&nbsp;
  <a href="public/tour/immersive-compact.webp"><img src="public/tour/immersive-compact.webp" width="43%" alt="Immersive panel with the same lyrics over a backdrop drawn from the cover art" /></a>
</p>

**Classic** keeps the controls visible. **Immersive** reveals them when you hover over the track header or focus it with the keyboard. Try either layout in the sidebar or floating over the video.

- **Replay a line.** Click a lyric in the panel to jump to that moment. Switch between word and line timing to see how the highlight changes.
- **Read along in another language.** Choose a language in the [language preview](https://ankitjigs.github.io/lyrical-website/#languages). In the panel, turn on Romanization and Translation together to see the Japanese original, its pronunciation in Latin letters and the English meaning.
- **Try karaoke.** In the [showcase](https://ankitjigs.github.io/lyrical-website/#showcase), compare the Classic, Subtitle card and Glass card overlays. Adjust the size, position and motion of the words.
- **Make a palette.** Pick a preset or choose artwork from your device. The [theme playground](https://ankitjigs.github.io/lyrical-website/#themes) samples colors locally and lets you save a JSON theme.

The [product tour](https://ankitjigs.github.io/lyrical-website/#tour) includes 37 screenshots captured from the extension, including Mini Companion, the collapsed panel and settings dialogs. In the extension, timing, lyrics and translations vary by recording and source.

## Privacy

The preview requires no account. It processes artwork in your browser and keeps your demo settings in memory. GitHub Pages logs visitors’ IP addresses for security. The Genius shortcut opens a DuckDuckGo search for the sample artist and title. See [privacy and permissions](https://ankitjigs.github.io/lyrical-website/privacy/) for details about the website and extension.

Keep personal information, credentials, private video links and third-party lyrics out of public issues, screenshots and logs.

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
- Timing, theme data and the JSON export live in `src/lib/track.ts`. Keep the guide lyrics, translations and pronunciation samples aligned.
- When updating dependencies, refresh the license texts in `public/third-party-notices.txt` from the installed versions.
- The product tour uses WebP captures in `public/tour/`, listed in `src/lib/tour.ts`. These are static screenshots from Lyrical 2.0.0. Refresh them when the extension UI changes. Use the built 580 × 580 popup with empty storage and the English catalog. For panel views, render the extension’s actual panel and Mini Companion with the Afterglow sample, Aurora theme and a playback time of 13.4 seconds. Keep sample source labels separate from live provider lookups.
- The interactive website demo shares its clock across previews. It illustrates timing, appearance and karaoke controls without playing or filtering audio. The immersive views use Lyrical’s CSS fallback animations.

## License and credits

The banner and sharing preview use the site’s [twilight artwork](public/sky.webp). The landscape and decorative waveform were drawn in code to match the [original *Afterglow* cover](public/afterglow.svg). Inter is used for the interface, Instrument Serif italic for headline accents and Plus Jakarta Sans for the outlined Lyrical wordmark.

Copyright © 2026 Lyrical contributors. The website code is available under the [GNU General Public License, version 3 only](LICENSE), without warranty to the extent permitted by law. See the [dependency notices](public/third-party-notices.txt) and the licenses for [Inter](public/inter-license.txt), [Instrument Serif](public/serif-license.txt), [Plus Jakarta Sans](public/jakarta-license.txt), [shadcn/ui](public/shadcn-license.txt) and [Octicons](public/octicons-license.txt).

Lyrical is independent of YouTube, Google and the lyrics services shown in the preview. Their names and marks identify the services depicted and do not imply sponsorship or endorsement. The code license does not grant permission to use third-party trademarks, access a service or redistribute someone else’s lyrics, captions or artwork.
