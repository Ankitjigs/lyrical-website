// Original guide lyrics. Twelve four-beat bars at 80 beats per minute.
export const lyrics = [
  "The train pulls out at dusk",
  "The windows fill with gold",
  "The skyline slips away",
  "The city lights below",
  "We chase the afterglow",
  "With nowhere left to go",
  "Just you and the radio",
  "A signal through the rain",
  "Your fingers trace the glass",
  "The hills forget our names",
  "The last light lingers on",
  "We carry it back home",
];
export const translated = [
  "夕暮れに列車が出る",
  "窓が金色に染まる",
  "街並みが遠ざかる",
  "眼下に街の灯り",
  "僕らは残光を追う",
  "もう行くあてもなく",
  "君とラジオだけ",
  "雨の中の信号",
  "君の指が窓をなぞる",
  "丘は僕らの名前を忘れる",
  "最後の光がまだ残る",
  "その光を家へ持ち帰る",
];
export const readings = [
  "Yūgure ni ressha ga deru",
  "Mado ga kin'iro ni somaru",
  "Machinami ga tōzakaru",
  "Ganka ni machi no akari",
  "Bokura wa zankō o ou",
  "Mō iku ate mo naku",
  "Kimi to rajio dake",
  "Ame no naka no shingō",
  "Kimi no yubi ga mado o nazoru",
  "Oka wa bokura no namae o wasureru",
  "Saigo no hikari ga mada nokoru",
  "Sono hikari o ie e mochikaeru",
];

// Longer words get longer intervals within the three-second demo line.
export function wordTimings(text: string) {
  const words = text.split(" ");
  const weights = words.map((word) => Math.max(3, word.length));
  const total = weights.reduce((a, b) => a + b, 0);
  let cursor = 0;
  return words.map((word, i) => {
    const start = cursor / total;
    cursor += weights[i];
    return { word, start, span: weights[i] / total };
  });
}
export function lyricPosition(time: number, offset: number) {
  const position = Math.max(0, Math.min(duration, time - offset)) / lineTime;
  const index = Math.min(lyrics.length - 1, Math.floor(position));
  return { index, phase: position - index };
}
export const languages = [
  ["Hindi", "hi", "चाँद हमें घर की राह दिखाए", "Chaand hamein ghar ki raah dikhaae"],
  ["Japanese", "ja", "月が帰り道を照らす", "Tsuki ga kaerimichi o terasu"],
  [
    "Korean",
    "ko",
    "달빛이 집으로 가는 길을 비춰",
    "Dalbichi jibeuro ganeun gireul bichwo",
  ],
  ["English", "en", "Let the moon lead us home", ""],
];
export const lineTime = 3;
export const duration = lyrics.length * lineTime;
export const timeLabel = (time: number) =>
  "0:" + String(Math.floor(time)).padStart(2, "0");
export const themes = [
  {
    name: "Dynamic",
    start: "#353058",
    end: "#46233f",
    accent: "#ffafd9",
    hue: 0,
  },
  {
    name: "Midnight",
    start: "#1a1a2e",
    end: "#16213e",
    accent: "#3ea6ff",
    hue: -46,
  },
  {
    name: "Sunset Vinyl",
    start: "#3b1020",
    end: "#7a2f1f",
    accent: "#ff8b5e",
    hue: 64,
  },
  {
    name: "Aurora",
    start: "#052f2c",
    end: "#0d1f33",
    accent: "#57e6c2",
    hue: -114,
  },
  {
    name: "Mono Signal",
    start: "#171717",
    end: "#2b2b2b",
    accent: "#d4d4d4",
    hue: 0,
  },
];
export type Theme = (typeof themes)[number];
export function themeFile({ name, start, end, accent }: Theme) {
  const draft = {
    name,
    panelStart: start,
    panelEnd: end,
    accent,
    cardBg: start,
    textPrimary: "#ffffff",
    textSecondary: "#ddd9ea",
    romanized: accent,
    translated: accent,
  };
  return {
    app: "Lyrical",
    type: "custom-theme",
    version: 1,
    exportedAt: Date.now(),
    theme: {
      name,
      author: "You",
      description: "Created in the Lyrical theme playground.",
      draft,
    },
  };
}
