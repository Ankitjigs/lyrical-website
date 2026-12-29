import {
  useRef,
  useState,
  useEffect,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  ChevronDown,
  Languages,
  Pause,
  Play,
  SlidersHorizontal,
  X,
  SkipBack,
  SkipForward,
  Check,
  Download,
  ImagePlus,
  RotateCcw,
} from "lucide-react";
import { GitHubIcon } from "./GitHubIcon";
import { motion, MotionConfig } from "motion/react";
import { Popover, ToggleGroup } from "radix-ui";
import { Switch } from "@/components/ui/switch";
import {
  lyrics,
  lyricPosition,
  languages,
  themes,
  duration,
  lineTime,
  themeFile,
  timeLabel,
  type Theme,
} from "@/lib/track";
import { github, base } from "@/lib/config";
import { cn } from "@/lib/utils";
import "../styles/experience.css";
import {
  PanelPreview,
  ViewPicker,
  type PanelOptions,
  type View,
} from "./PanelPreview";
import { TimedWords, type KaraokeMotion, type Overlay } from "./TimedWords";

function Choices({
  label,
  items,
  value,
  change,
}: {
  label: string;
  items: string[];
  value: string;
  change: (v: string) => void;
}) {
  return (
    <ToggleGroup.Root
      aria-label={label}
      className="choices"
      type="single"
      value={value}
      onValueChange={(v) => v && change(v)}
    >
      {items.map((item) => (
        <ToggleGroup.Item key={item} value={item}>
          {item}
        </ToggleGroup.Item>
      ))}
    </ToggleGroup.Root>
  );
}

function IconButton({
  label,
  action,
  children,
  on,
  style,
}: {
  label: string;
  action: () => void;
  children: ReactNode;
  on?: boolean;
  style?: string;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={on}
      className={cn("icon", style)}
      onClick={action}
    >
      {children}
    </button>
  );
}

// A silent animation clock shared by the panel and stage. Update the sweep
// without rendering all the controls on every frame.
function useTrack(trim: number) {
  const [time, setTime] = useState(13.4);
  const [playing, setPlaying] = useState(false);
  const frameTime = useRef(time);
  const root = useRef<HTMLDivElement>(null);
  const [globalOffset, setOffset] = useState(0);
  const offset = globalOffset + trim;
  const { index } = lyricPosition(time, offset);
  function adjust(next: number) {
    setOffset(Math.min(120, Math.max(-120, Math.round(next * 10) / 10)));
    setTime(frameTime.current);
  }
  function renderFrame(next: number) {
    frameTime.current = next;
    if (!root.current) return;
    const { phase } = lyricPosition(next, offset);
    root.current.style.setProperty("--phase", String(phase));
    root.current.style.setProperty("--progress", (next / duration) * 100 + "%");
    root.current
      .querySelectorAll<HTMLInputElement>(".demo-progress")
      .forEach((input) => {
        input.value = String(next);
      });
  }
  useEffect(() => {
    renderFrame(frameTime.current);
  }, [offset]);
  function seek(value: number) {
    const next = Math.max(0, Math.min(duration, value));
    renderFrame(next);
    setTime(next);
  }
  function toggle() {
    if (playing) seek(frameTime.current);
    else if (frameTime.current >= duration) seek(0);
    setPlaying(!playing);
  }
  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    let last = performance.now();
    function tick(now: number) {
      const current = frameTime.current;
      const next = Math.min(duration, current + Math.max(0, now - last) / 1000);
      last = now;
      renderFrame(next);
      if (
        Math.floor(next) !== Math.floor(current) ||
        lyricPosition(current, offset).index !==
          lyricPosition(next, offset).index
      )
        setTime(next);
      if (next >= duration) {
        setPlaying(false);
        return;
      }
      frame = requestAnimationFrame(tick);
    }
    function suspend() {
      if (document.hidden) {
        setTime(frameTime.current);
        setPlaying(false);
      }
    }
    document.addEventListener("visibilitychange", suspend);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", suspend);
    };
  }, [playing, offset]);
  return {
    root,
    playing,
    time,
    seek,
    toggle,
    index,
    offset: globalOffset,
    adjust,
  };
}
type Track = ReturnType<typeof useTrack>;

function PlayButton({ track }: { track: Track }) {
  return (
    <IconButton
      label={track.playing ? "Pause demo" : "Play demo"}
      style="play"
      action={track.toggle}
    >
      {track.playing ? (
        <Pause size={21} fill="currentColor" />
      ) : (
        <Play size={21} fill="currentColor" />
      )}
    </IconButton>
  );
}

function Player({
  track,
  options,
  update,
  theme,
  choose,
  art,
}: {
  track: Track;
  options: PanelOptions;
  update: (o: Partial<PanelOptions>) => void;
  theme: Theme;
  choose: (t: Theme) => void;
  art: string;
}) {
  const [view, setView] = useState<View>("Classic · Compact");
  const expanded = useRef<View>("Classic · Compact");
  function select(v: View) {
    if (v.endsWith("Compact") || v.endsWith("Regular")) expanded.current = v;
    setView(v);
  }
  function move(direction: number) {
    track.seek(
      ((track.index + lyrics.length + direction) % lyrics.length) * lineTime +
        track.offset +
        options.trims[options.word ? "Word" : "Line"],
    );
  }
  return (
    <div className="player" role="region" aria-label="Afterglow lyrics player">
      <PanelPreview
        key={view}
        view={view}
        art={art}
        track={track}
        options={options}
        update={update}
        collapse={() => select("Collapsed preview")}
        expand={() => select(expanded.current)}
      />
      <div className="demo-console">
        <ViewPicker view={view} select={select} />
        <div className="console-transport">
          <IconButton label="Previous line" action={() => move(-1)}>
            <SkipBack size={15} fill="currentColor" />
          </IconButton>
          <PlayButton track={track} />
          <IconButton label="Next line" action={() => move(1)}>
            <SkipForward size={15} fill="currentColor" />
          </IconButton>
        </div>
        <Popover.Root>
          <Popover.Trigger
            className="icon"
            title="Demo settings"
            aria-label="Demo settings"
          >
            <SlidersHorizontal size={17} />
          </Popover.Trigger>
          <Popover.Portal>
            <Popover.Content
              className="settings"
              sideOffset={8}
              collisionPadding={18}
              align="end"
            >
              <div>
                <b>Demo settings</b>
                <Popover.Close className="icon" aria-label="Close settings">
                  <X size={16} />
                </Popover.Close>
              </div>
              <label>
                Modern Gentle{" "}
                <Switch
                  checked={options.gentle}
                  onCheckedChange={(gentle) => update({ gentle })}
                />
              </label>
              <label>
                Translation{" "}
                <Switch
                  checked={options.translate}
                  onCheckedChange={(translate) => update({ translate })}
                />
              </label>
              <label>
                Romanization (Japanese){" "}
                <Switch
                  checked={options.romanize}
                  onCheckedChange={(romanize) => update({ romanize })}
                />
              </label>
              <label>
                Karaoke{" "}
                <Switch
                  checked={options.karaoke}
                  onCheckedChange={(karaoke) => update({ karaoke })}
                />
              </label>
              {options.karaoke && (
                <KaraokeOptions options={options} update={update} />
              )}
              <div>
                Theme <Swatches theme={theme} choose={choose} />
              </div>
              <small>This preview is silent. Click a line to jump to it.</small>
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>
      </div>
      <div className="demo-label">
        Silent demo · Sample lyrics and sources
        {options.karaoke && <a href="#showcase">See video overlay ↓</a>}
      </div>
    </div>
  );
}
function Swatches({
  theme,
  choose,
}: {
  theme: Theme;
  choose: (t: Theme) => void;
}) {
  return (
    <div className="swatches">
      {themes.map((t) => (
        <button
          key={t.name}
          aria-label={t.name}
          aria-pressed={theme.name === t.name}
          title={t.name}
          onClick={() => choose(t)}
          style={{ background: t.accent }}
        >
          {theme.name === t.name && <Check size={14} />}
        </button>
      ))}
    </div>
  );
}

function LanguageDemo() {
  const [selected, select] = useState("Hindi");
  const [, tag, line, reading] = languages.find(([name]) => selected === name)!;
  return (
    <div className="feature-row language">
      <div className="language-card">
        <div className="small-label">
          <Languages size={18} /> {selected}
        </div>
        <motion.div
          key={tag}
          initial={{ opacity: 0, y: 7 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <strong lang={tag}>{line}</strong>
          {reading && <span>{reading}</span>}
          <p>{tag === "en" ? "चाँद हमें घर की राह दिखाए" : languages[3][2]}</p>
        </motion.div>
      </div>
      <div className="copy-block">
        <span className="eyebrow">Translation & romanization</span>
        <h2>
          Sing in any <em>language.</em>
        </h2>
        <p>
          Keep the original words, their pronunciation and the meaning together.
          Try the same line in four languages.
        </p>
        <Choices
          items={languages.map((l) => l[0])}
          label="Demo language"
          value={selected}
          change={select}
        />
      </div>
    </div>
  );
}

type Controls = {
  options: PanelOptions;
  update: (o: Partial<PanelOptions>) => void;
};
function KaraokeOptions({ options, update }: Controls) {
  return (
    <section className="karaoke-options">
      <span>Overlay style</span>
      <Choices
        label="Overlay style"
        items={["Classic", "Subtitle card", "Glass card"]}
        value={options.overlay}
        change={(overlay) => update({ overlay: overlay as Overlay })}
      />
      <span>Karaoke animation</span>
      <Choices
        label="Karaoke animation"
        items={["Classic", "Modern", "No animation"]}
        value={options.animation}
        change={(animation) =>
          update({ animation: animation as KaraokeMotion })
        }
      />
    </section>
  );
}

function Stage({
  track,
  options,
  update,
  art,
}: Controls & { track: Track; art: string }) {
  const [layout, setLayout] = useState("Karaoke");
  const [panel, setPanel] = useState("Classic");
  const [size, setSize] = useState("Compact");
  const [position, setPosition] = useState(69);
  const [textSize, setTextSize] = useState("Medium");
  const [side, setSide] = useState("Right");
  const lastPanel = useRef("Sidebar");
  useEffect(() => {
    if (options.karaoke) setLayout("Karaoke");
  }, [options.karaoke]);
  const view: View =
    layout === "Mini"
      ? "Mini Companion"
      : layout === "Collapsed"
        ? "Collapsed preview"
        : ((panel + " · " + size) as View);
  const frame = useRef<HTMLDivElement>(null);
  const isPanel = layout === "Sidebar" || layout === "Floating";
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const observer = new ResizeObserver(
      ([
        {
          contentRect: { width, height },
        },
      ]) => {
        const scale = Math.min(
          1,
          width / (layout === "Mini" ? 340 : 429),
          height / (view.endsWith("Regular") ? 780 : isPanel ? 504 : 150),
        );
        el.style.setProperty("--preview-scale", String(scale));
      },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [layout, view, isPanel]);
  return (
    <div className="feature-row stage-row">
      <div className="copy-block">
        <span className="eyebrow">Showcase</span>
        <h2>
          Find your <em>stage.</em>
        </h2>
        <p>
          Switch layouts and try each animation. Press play to see the words
          light up in this silent preview.
        </p>
        <Choices
          label="Panel layout"
          items={["Karaoke", "Sidebar", "Floating", "Mini", "Collapsed"]}
          value={layout}
          change={(next) => {
            if (next === "Floating" || next === "Sidebar")
              lastPanel.current = next;
            setLayout(next);
            if (next !== "Karaoke") update({ karaoke: false });
          }}
        />
        <div className="settings-list">
          {layout === "Karaoke" ? (
            <>
              <KaraokeOptions options={options} update={update} />
              <div>
                Text size
                <Choices
                  label="Karaoke text size"
                  items={["Small", "Medium", "Large", "X-Large"]}
                  value={textSize}
                  change={setTextSize}
                />
              </div>
              <label>
                Vertical position
                <input
                  type="range"
                  min="8"
                  max="88"
                  value={position}
                  onChange={(e) => setPosition(Number(e.target.value))}
                />
              </label>
            </>
          ) : (
            <>
              {isPanel && (
                <>
                  <div>
                    Layout{" "}
                    <Choices
                      label="Panel appearance"
                      items={["Classic", "Immersive"]}
                      value={panel}
                      change={setPanel}
                    />
                  </div>
                  <div>
                    Size{" "}
                    <Choices
                      label="Panel size"
                      items={["Compact", "Regular"]}
                      value={size}
                      change={setSize}
                    />
                  </div>
                </>
              )}
              {isPanel && panel === "Immersive" && (
                <>
                  <div>
                    Background{" "}
                    <Choices
                      label="Immersive background"
                      items={[
                        "Artwork waves",
                        "Theme waves",
                        "Static gradient",
                      ]}
                      value={options.backdrop}
                      change={(v) =>
                        update({ backdrop: v as PanelOptions["backdrop"] })
                      }
                    />
                  </div>
                  {options.backdrop !== "Static gradient" && (
                    <div>
                      Wave motion{" "}
                      <Choices
                        label="Wave motion"
                        items={["Gentle", "Modern"]}
                        value={options.wave}
                        change={(v) =>
                          update({ wave: v as PanelOptions["wave"] })
                        }
                      />
                    </div>
                  )}
                </>
              )}
              {layout === "Floating" && (
                <div>
                  Position{" "}
                  <Choices
                    label="Floating position"
                    items={["Left", "Center", "Right"]}
                    value={side}
                    change={setSide}
                  />
                </div>
              )}
              <div>
                Animation{" "}
                <Choices
                  label="Panel animation"
                  items={["Classic", "Modern Gentle"]}
                  value={options.gentle ? "Modern Gentle" : "Classic"}
                  change={(v) =>
                    update({ gentle: v === "Modern Gentle", word: true })
                  }
                />
              </div>
            </>
          )}
        </div>
      </div>
      <div className={cn("stage", layout)} data-position={side}>
        <div className={cn("scene", track.playing && "active")} />
        {layout === "Karaoke" ? (
          <div className="overlay-area">
            <motion.div
              layout="size"
              className="stage-text"
              data-overlay={options.overlay}
              data-size={textSize}
              style={{ "--position": position + "%" } as CSSProperties}
            >
              <strong key={track.index}>
                <TimedWords
                  text={lyrics[track.index]}
                  effect={options.animation}
                />
              </strong>
            </motion.div>
          </div>
        ) : (
          <div className="stage-panel" ref={frame}>
            <PanelPreview
              key={view}
              track={track}
              view={view}
              options={{ ...options, karaoke: false }}
              art={art}
              update={(change) =>
                change.karaoke ? setLayout("Karaoke") : update(change)
              }
              collapse={() => setLayout("Collapsed")}
              expand={() => setLayout(lastPanel.current)}
            />
          </div>
        )}
        <div className="stage-controls">
          <PlayButton track={track} />
          <span>
            {timeLabel(track.time)} / {timeLabel(duration)}
          </span>
          <IconButton label="Restart preview" action={() => track.seek(0)}>
            <RotateCcw size={18} />
          </IconButton>
        </div>
      </div>
    </div>
  );
}
function Playground({
  track,
  options,
  update,
  art,
  setArt,
  theme,
  choose,
}: {
  track: Track;
  options: PanelOptions;
  update: Controls["update"];
  art: string;
  setArt: (url: string) => void;
  theme: Theme;
  choose: (t: Theme) => void;
}) {
  const [problem, setProblem] = useState("");
  const [collapsed, setCollapsed] = useState(false);
  useEffect(
    () => () => {
      if (art.startsWith("blob:")) URL.revokeObjectURL(art);
    },
    [art],
  );
  async function sample(file?: File) {
    if (!file) return;
    setProblem("");
    if (
      file.size > 10000000 ||
      !["image/png", "image/jpeg", "image/webp"].includes(file.type)
    ) {
      setProblem("Choose a PNG, JPEG or WebP under 10 MB.");
      return;
    }
    try {
      const image = await createImageBitmap(file, {
        resizeWidth: 64,
        resizeHeight: 64,
      });
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 64;
      const context = canvas.getContext("2d")!;
      context.drawImage(image, 0, 0);
      image.close();
      const pixels = context.getImageData(0, 0, 64, 64).data;
      function tint(start: number, end: number, mix: number, lift = 0) {
        const color = [0, 0, 0];
        for (let i = start * 64 * 4; i < end * 64 * 4; i += 4) {
          for (let j = 0; j < 3; j++) color[j] += pixels[i + j];
        }
        return (
          "#" +
          color
            .map((c) =>
              Math.round(lift + (c * mix) / ((end - start) * 64))
                .toString(16)
                .padStart(2, "0"),
            )
            .join("")
        );
      }
      setArt(URL.createObjectURL(file));
      choose({
        name: "Artwork",
        start: tint(0, 32, 0.34),
        end: tint(32, 64, 0.45),
        accent: tint(0, 64, 0.52, 122),
        hue: 0,
      });
    } catch {
      setProblem("Couldn’t read that image. Try another artwork.");
    }
  }
  function save() {
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(themeFile(theme), null, 2)], {
        type: "application/json",
      }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download =
      "lyrical-" + theme.name.toLowerCase().replaceAll(" ", "-") + ".json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return (
    <section id="themes" className="section playground">
      <div className="wrap feature-row">
        <div className="copy-block">
          <span className="eyebrow">Theme playground</span>
          <h2>
            Make it <em>yours.</em>
          </h2>
          <p>
            Preview the panel colors, try your own artwork and import your saved
            palette as a custom theme in Lyrical.
          </p>
          <div className="palette-list">
            {themes.map((t) => (
              <button
                key={t.name}
                onClick={() => choose(t)}
                aria-pressed={theme.name === t.name}
              >
                <i
                  style={{
                    background:
                      "linear-gradient(135deg," +
                      t.start +
                      "," +
                      t.accent +
                      ")",
                  }}
                />
                {t.name}
              </button>
            ))}
          </div>
          <div className="colors">
            {(["start", "end", "accent"] as const).map((key, i) => (
              <label key={key}>
                <input
                  type="color"
                  value={theme[key]}
                  onChange={(e) =>
                    choose({ ...theme, name: "Custom", [key]: e.target.value })
                  }
                />
                {["Start", "End", "Accent"][i]}
              </label>
            ))}
          </div>
          <div className="actions">
            <button className="button outline" onClick={save}>
              <Download size={16} />
              Download theme
            </button>
            <label className="upload">
              <ImagePlus size={17} />
              Use artwork
              <input
                className="sr-only"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => {
                  sample(e.target.files?.[0]);
                  e.target.value = "";
                }}
              />
            </label>
          </div>
          {problem && <span role="alert">{problem}</span>}
        </div>
        <div className="preview">
          <PanelPreview
            view={collapsed ? "Collapsed preview" : "Classic · Compact"}
            collapse={() => setCollapsed(true)}
            expand={() => setCollapsed(false)}
            art={art}
            track={track}
            options={options}
            update={update}
          />
        </div>
      </div>
    </section>
  );
}

export default function Experience() {
  const [theme, choose] = useState(themes[0]);
  const [art, setArt] = useState(base + "cover.webp");
  const [options, set] = useState<PanelOptions>({
    gentle: true,
    backdrop: "Artwork waves",
    wave: "Gentle",
    translate: true,
    romanize: false,
    word: true,
    trims: { Word: 0, Line: 0 },
    animation: "Modern",
    overlay: "Subtitle card",
    karaoke: false,
  });
  const track = useTrack(options.trims[options.word ? "Word" : "Line"]);
  const update = (o: Partial<PanelOptions>) =>
    set((prev) => ({ ...prev, ...o }));
  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={track.root}
        style={
          {
            "--phase": 13.4 / lineTime - 4,
            "--progress": (13.4 / duration) * 100 + "%",
            "--hue": theme.hue + "deg",
            "--start": theme.start,
            "--end": theme.end,
            "--accent": theme.accent,
          } as CSSProperties
        }
      >
        <section className="hero">
          <div className="sky" />
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <div className="badge">
                <svg
                  width="20"
                  height="15"
                  viewBox="0 0 20 15"
                  aria-hidden="true"
                >
                  <rect width="20" height="14" y=".5" rx="4" fill="#ff2342" />
                  <path d="M8 4.4v6.2l5.4-3.1z" fill="white" />
                </svg>
                Made for YouTube
              </div>
              <h1>
                Every word.
                <br />
                <em>In perfect sync.</em>
              </h1>
              <p>
                Follow synced lyrics beside your YouTube video, read a
                translation or sing along in karaoke mode.
              </p>
              <div className="actions">
                <a className="button primary" href="#tour">
                  <Play size={17} fill="currentColor" />
                  Take the tour
                </a>
                <a className="button outline" href={github}>
                  <GitHubIcon size={19} />
                  Private GitHub repo
                </a>
              </div>
              <div className="beneath">
                Coming soon <i /> Personal project in development
              </div>
            </div>
            <Player
              art={art}
              track={track}
              options={options}
              update={update}
              theme={theme}
              choose={choose}
            />
          </div>
          <a className="explore" href="#showcase">
            Explore <ChevronDown size={17} />
          </a>
        </section>
        <section className="wrap section showcase" id="showcase">
          <Stage art={art} track={track} options={options} update={update} />
          <LanguageDemo />
        </section>
        <Playground
          track={track}
          options={options}
          update={update}
          art={art}
          setArt={setArt}
          theme={theme}
          choose={choose}
        />
      </div>
    </MotionConfig>
  );
}
