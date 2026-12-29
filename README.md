# Lyrical website

[Explore the Lyrical preview](https://ankitjigs.github.io/lyrical-website/) and try a silent karaoke demo, browse the extension interface or make a color theme. Lyrical is a personal project in development. The [extension repository](https://github.com/Ankitjigs/Lyrical) is private.

## Development

Use Node 24 LTS and npm. Run `npm ci` followed by `npm run dev`. Run `npm run check`, `npm run build` and then `npm test` to check types, compile the site and verify the shipped content. `npm run preview` serves the production build.

## Publishing

GitHub Actions checks pull requests and deploys successful builds of `main` to GitHub Pages under `/lyrical-website/`. Only the static files in `dist/` are deployed. Keep extension packages and source archives out of this repository.

## Updates

- Update the preview notes in `src/pages/changelog.mdx` and the data disclosures in `src/pages/privacy.mdx` as the project changes.
- The demo uses a silent 36-second animation with one original guide lyric every three seconds. Timing, theme data and the JSON export live in `src/lib/track.ts`. The language and panel samples illustrate the extension locally. They do not fetch external lyrics.
- The product tour uses WebP captures in `public/tour/`, listed in `src/lib/tour.ts`. These are static screenshots from Lyrical 2.0.0. Refresh them when the extension UI changes. Use the built 580 × 580 popup with empty storage and the English catalog. For panel views, render the extension’s actual panel and Mini Companion with the Afterglow sample, Aurora theme and a playback time of 13.4 seconds. Keep sample source labels separate from live provider lookups.
- The interactive website demo shares its clock across previews. It illustrates timing, appearance and karaoke controls without playing or filtering audio. The immersive views use Lyrical’s CSS fallback animations.
- Website code is GPL-3.0-only. Font and component notices are in public/. The Lyrical logo and product identity belong to the project.
