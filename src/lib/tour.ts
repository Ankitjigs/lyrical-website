// Captured from the extension, with the site's silent Afterglow fixture.
export const tour = {
  Panels: [
    [
      "immersive-compact",
      "Immersive · Compact",
      "The artwork fills the panel. Hover over the track header or focus it to reveal the controls.",
    ],
    [
      "immersive-regular",
      "Immersive · Regular",
      "Keep the small track header and give the next few lines more room.",
    ],
    [
      "classic-compact",
      "Classic · Compact",
      "Keep the lyrics source, language controls and timing adjustment in view.",
    ],
    [
      "classic-regular",
      "Classic · Regular",
      "A larger cover sits above the playback progress and lyrics.",
    ],
    [
      "collapsed",
      "Collapsed preview",
      "Collapse the panel to follow the current line beside the artwork.",
    ],
    [
      "mini",
      "Mini Companion",
      "Follow the current line above YouTube’s miniplayer on Home and Search.",
    ],
    [
      "three-lines",
      "Three-line view",
      "Read the Japanese original, its pronunciation and the English translation together.",
    ],
    [
      "revealed",
      "Immersive controls",
      "The dock opens under the track header, leaving the rest of the panel in place.",
    ],
    [
      "source-menu",
      "Source picker",
      "Compare available sources for the same recording and switch between them.",
    ],
    [
      "timing",
      "Adjust timing",
      "Move the lyrics earlier or later to match the recording.",
    ],
    [
      "sing",
      "Karaoke mode",
      "The lyrics move onto the video. The panel keeps the exit and vocal controls close by.",
    ],
    [
      "vocals",
      "Vocal controls",
      "Reduce lead vocals on stereo recordings, then fine-tune the balance and bass.",
    ],
    [
      "searching",
      "Finding lyrics",
      "The loading indicator appears while Lyrical checks for a matching track.",
    ],
    [
      "empty",
      "No lyrics found",
      "Retry the search or use the Genius shortcut when no track matches.",
    ],
  ],
  Settings: [
    [
      "behavior",
      "Panel behavior",
      "Choose Sidebar or Floating panel, then pick a Classic or Immersive layout.",
    ],
    [
      "floating",
      "Immersive background",
      "Choose artwork waves, theme waves or a static gradient.",
    ],
    [
      "placement",
      "Floating position",
      "Choose a starting position or move the floating panel where you want it.",
    ],
    [
      "appearance",
      "Lyrics appearance",
      "Adjust typography, Compact mode, motion and the collapsed cover.",
    ],
    [
      "karaoke",
      "Karaoke overlays",
      "Put words directly on the video or use a subtitle or glass card.",
    ],
    [
      "karaoke-motion",
      "Karaoke animation",
      "Choose text size, position and how the words move as you sing.",
    ],
    ["themes", "Themes", "Pick a built-in theme or save a custom style."],
    [
      "translation",
      "Translation",
      "Choose a target language and decide which languages to skip.",
    ],
    [
      "romanization",
      "Romanization",
      "Read pronunciation in Latin letters without changing the original lyrics.",
    ],
    [
      "language",
      "Display language",
      "Set the language of the extension independently of the lyrics.",
    ],
    [
      "sources",
      "Source priority",
      "Reorder providers and turn individual lyric sources on or off.",
    ],
    [
      "general",
      "General",
      "Check storage usage and manage lyrics saved on this device.",
    ],
    [
      "about",
      "About",
      "Find the installed version, project credits and license.",
    ],
  ],
  Dialogs: [
    [
      "type",
      "Lyrics typography",
      "Compare all four sizes using the original line, pronunciation and translation.",
    ],
    [
      "header",
      "Header animations",
      "Choose cover and title transitions, scrolling titles and the progress bar.",
    ],
    [
      "loading",
      "Loading animation",
      "Choose an indicator for lyric searches or keep just the search message.",
    ],
    [
      "palettes",
      "Theme picker",
      "Compare built-in palettes and find your saved themes.",
    ],
    [
      "custom",
      "Create a theme",
      "Adjust colors for the panel, cards and individual lyric lines with a live preview.",
    ],
    [
      "import",
      "Import a theme",
      "Open a JSON file or paste the theme into the import dialog.",
    ],
    [
      "picker",
      "Translation language",
      "Search the translation languages by name or language code.",
    ],
    [
      "exclusions",
      "Excluded languages",
      "Set separate exceptions for translation and romanization.",
    ],
    [
      "locales",
      "Display language",
      "Keep the browser default or choose the interface language.",
    ],
    [
      "cache",
      "Cache Editor",
      "Find and manage stored songs, sources and versions. This capture shows an empty cache.",
    ],
  ],
} as const;

export type Group = keyof typeof tour;
export const groups = Object.keys(tour) as Group[];
