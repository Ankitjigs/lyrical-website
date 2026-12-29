import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import {
  duration,
  lyrics,
  translated,
  themes,
  themeFile,
  languages,
  timeLabel,
  readings,
  lyricPosition,
} from "../src/lib/track.ts";
import { tour } from "../src/lib/tour.ts";
const base = process.env.SITE_BASE || "/";

test("demo stays silent and guide lines have matching translations", () => {
  assert.doesNotMatch(
    readFileSync("dist/index.html", "utf8"),
    /<audio|\.wav|\.mp3/i,
  );
  assert.equal(timeLabel(duration), "0:36");
  assert.equal(lyrics.length, translated.length);
  assert.equal(readings.length, lyrics.length);
  assert.equal(languages.length, 4);
});
test("the English preview preloads Inter, Instrument Serif and the twilight background", () => {
  const html = readFileSync("dist/index.html", "utf8");
  assert.equal(languages[0][0], "English");
  assert.equal(languages[0][2], lyrics[4]);
  assert.match(html, /inter\.woff2/);
  assert.match(html, /serif\.woff2/);
  assert.match(html, /sky\.webp/);
  assert.match(html, /<em>In sync\.<\/em>/);
  assert.doesNotMatch(
    html,
    /[\p{Script=Devanagari}\p{Script=Hiragana}\p{Script=Han}\p{Script=Hangul}]/u,
  );
  assert.doesNotMatch(html, /cover\.webp|jakarta\.woff2/);
});
test("the sharing image resolves under the deployed base path", () => {
  const html = readFileSync("dist/index.html", "utf8");
  const [, image] = html.match(/property="og:image" content="([^"]+)"/) ?? [];
  assert.equal(new URL(image).pathname, base + "lyrical-preview.jpg");
  assert.ok(existsSync("dist/lyrical-preview.jpg"));
});
test("the product tour ships all panel sizes, popup tabs and their dialogs", () => {
  const screens = Object.values(tour).flat();
  const ids = new Set(screens.map(([id]) => id));
  assert.equal(ids.size, screens.length);
  for (const id of [
    "classic-compact",
    "classic-regular",
    "immersive-compact",
    "immersive-regular",
    "collapsed",
    "mini",
    "source-menu",
    "timing",
    "sing",
    "vocals",
    "general",
    "appearance",
    "behavior",
    "karaoke",
    "themes",
    "translation",
    "romanization",
    "language",
    "sources",
    "about",
    "header",
    "custom",
    "exclusions",
    "type",
    "loading",
    "cache",
  ]) {
    assert.ok(ids.has(id), id);
  }
  for (const [id, name, caption] of screens) {
    assert.ok(name && caption);
    const bytes = readFileSync("dist/tour/" + id + ".webp");
    assert.equal(bytes.toString("ascii", 8, 12), "WEBP", id);
  }
});
test("demo timing stays within the fixture when the offset moves past either end", () => {
  assert.equal(lyricPosition(0, 120).index, 0);
  assert.equal(lyricPosition(12, -120).index, lyrics.length - 1);
  assert.equal(lyricPosition(12, 0.1).index, 3);
  assert.equal(lyricPosition(12, -0.1).index, 4);
});
test("theme exports include every editable color", () => {
  for (const theme of themes) {
    const file = themeFile(theme);
    assert.equal(file.app, "Lyrical");
    assert.equal(file.type, "custom-theme");
    assert.equal(file.version, 1);
    const colors = Object.entries(file.theme.draft).filter(
      ([name]) => name !== "name",
    );
    assert.equal(colors.length, 8);
    for (const [, color] of colors) assert.match(color, /^#[a-f0-9]{6}$/i);
  }
});
test("panel progress is display-only like the extension", () => {
  const html = readFileSync("dist/index.html", "utf8");
  const bars = html.match(/<[^>]+class="demo-progress"[^>]*>/g) ?? [];
  assert.ok(bars.length >= 2);
  for (const bar of bars) {
    assert.match(bar, /^<div .*role="progressbar"/);
    assert.doesNotMatch(bar, /tabindex|type="range"/i);
  }
});
test("the preview ships no extension or source packages", () => {
  for (const folder of ["public", "dist"]) {
    for (const file of readdirSync(folder, { recursive: true })) {
      assert.doesNotMatch(
        file,
        /^downloads\b|\.(zip|tar|tgz|gz|xpi|crx|env)$/i,
      );
    }
  }
  const home = readFileSync("dist/index.html", "utf8");
  assert.match(home, /Coming soon/);
  assert.doesNotMatch(home, /\/downloads\/|Get Lyrical|Load unpacked/i);
});
test("all internal navigation and media links resolve in the static build", () => {
  for (const path of [
    "index.html",
    "privacy/index.html",
    "changelog/index.html",
    "404.html",
  ]) {
    const html = readFileSync("dist/" + path, "utf8");
    for (const [, link] of html.matchAll(/(?:href|src)="(\/[^"]*|#[^"]*)"/g)) {
      const [url, id] = link.split("#");
      if (url) assert.ok(url.startsWith(base), path + " -> " + url);
      const target = url
        ? "dist/" +
          url.slice(base.length) +
          (url.endsWith("/") ? "index.html" : "")
        : "dist/" + path;
      assert.ok(existsSync(target), path + " -> " + target);
      if (id)
        assert.ok(
          readFileSync(target, "utf8").includes('id="' + id + '"'),
          path + " -> " + link,
        );
    }
  }
});
