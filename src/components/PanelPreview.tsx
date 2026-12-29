import { base } from "@/lib/config";
import { useState, type CSSProperties, type ReactNode } from "react";
import { motion } from "motion/react";
import { DropdownMenu, Popover } from "radix-ui";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock3,
  ExternalLink,
  Languages,
  MicVocal,
  Music,
  MicOff,
  RotateCcw,
  Minus,
  Plus,
  Type,
  X,
  PanelRight,
  PictureInPicture2,
  Rows2,
  Sparkles,
} from "lucide-react";
import { LyricalMark } from "./LyricalMark";
import { LyricalWordmark } from "./LyricalWordmark";
import {
  lyrics,
  translated,
  readings,
  duration,
  lineTime,
  timeLabel,
} from "@/lib/track";
import { cn } from "@/lib/utils";
import { TimedWords, type KaraokeMotion, type Overlay } from "./TimedWords";
import "../styles/panel.css";

export const views = [
  "Classic · Compact",
  "Classic · Regular",
  "Immersive · Compact",
  "Immersive · Regular",
  "Mini Companion",
  "Collapsed preview",
] as const;
export type View = (typeof views)[number];
const viewIcons = [
  PanelRight,
  PanelRight,
  Sparkles,
  Sparkles,
  PictureInPicture2,
  Rows2,
];

export function ViewPicker({
  view,
  select,
}: {
  view: View;
  select: (view: View) => void;
}) {
  const i = views.indexOf(view);
  return (
    <div className="view-picker">
      <button
        aria-label="Previous panel view"
        title="Previous panel view"
        onClick={() => select(views[(i + views.length - 1) % views.length])}
      >
        <ChevronLeft size={15} />
      </button>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger aria-label={"Choose panel view: " + view}>
          {view}
          <ChevronDown size={13} />
        </DropdownMenu.Trigger>
        <DropdownMenu.Portal>
          <DropdownMenu.Content
            className="view-menu"
            align="center"
            sideOffset={10}
            collisionPadding={12}
          >
            <DropdownMenu.Label>Panel preview</DropdownMenu.Label>
            <DropdownMenu.RadioGroup
              value={view}
              onValueChange={(next) => select(next as View)}
            >
              {views.map((name, n) => {
                const Icon = viewIcons[n];
                return (
                  <DropdownMenu.RadioItem key={name} value={name}>
                    <Icon size={16} />
                    {name}
                    <DropdownMenu.ItemIndicator>
                      <Check size={16} />
                    </DropdownMenu.ItemIndicator>
                  </DropdownMenu.RadioItem>
                );
              })}
            </DropdownMenu.RadioGroup>
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
      <button
        aria-label="Next panel view"
        title="Next panel view"
        onClick={() => select(views[(i + 1) % views.length])}
      >
        <ChevronRight size={15} />
      </button>
    </div>
  );
}

export type PanelOptions = {
  gentle: boolean;
  backdrop: "Artwork waves" | "Theme waves" | "Static gradient";
  wave: "Gentle" | "Modern";
  translate: boolean;
  romanize: boolean;
  karaoke: boolean;
  word: boolean;
  trims: { Word: number; Line: number };
  animation: KaraokeMotion;
  overlay: Overlay;
};
export type PanelProps = {
  view: View;
  collapse: () => void;
  expand: () => void;
  dismiss?: () => void;
  track: {
    time: number;
    index: number;
    seek: (t: number) => void;
    offset: number;
    adjust: (v: number) => void;
  };
  options: PanelOptions;
  update: (o: Partial<PanelOptions>) => void;
  art?: string;
};
function Control({
  label,
  click,
  active,
  children,
}: {
  label: string;
  click: (event: React.MouseEvent<HTMLButtonElement>) => void;
  active?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      onClick={click}
    >
      {children}
    </button>
  );
}

function Dock({
  track,
  options,
  update,
}: Pick<PanelProps, "track" | "options" | "update">) {
  const { word, translate, romanize, karaoke } = options;
  const switchSource = () => update({ word: !word });
  return (
    <div className="demo-dock">
      <div>
        <Control label="Previous lyrics source" click={switchSource}>
          <ChevronLeft />
        </Control>
        <DropdownMenu.Root modal={false}>
          <DropdownMenu.Trigger aria-label="Choose lyrics source">
            <span className={cn("timing-mark", word && "words")} />
            {word ? "Unison" : "LRCLib"} <small>{word ? "1/2" : "2/2"}</small>
          </DropdownMenu.Trigger>
          <DropdownMenu.Portal>
            <DropdownMenu.Content
              className="sample-menu"
              align="start"
              sideOffset={7}
            >
              <DropdownMenu.RadioGroup
                value={word ? "Word" : "Line"}
                onValueChange={(value) => update({ word: value === "Word" })}
              >
                {["Word", "Line"].map((type, i) => (
                  <DropdownMenu.RadioItem key={type} value={type}>
                    <span className={cn("timing-mark", !i && "words")} />
                    {i ? "LRCLib" : "Better Lyrics Unison"}
                    <DropdownMenu.ItemIndicator>
                      <Check size={15} />
                    </DropdownMenu.ItemIndicator>
                  </DropdownMenu.RadioItem>
                ))}
              </DropdownMenu.RadioGroup>
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>
        <Control label="Next lyrics source" click={switchSource}>
          <ChevronRight />
        </Control>
      </div>
      <div>
        <Control
          label="Toggle translation"
          active={translate}
          click={() => update({ translate: !translate })}
        >
          <Languages />
        </Control>
        <Control
          label="Toggle romanization"
          active={romanize}
          click={() => update({ romanize: !romanize })}
        >
          <Type />
        </Control>
        <Control
          label="Karaoke mode"
          active={karaoke}
          click={() => update({ karaoke: !karaoke })}
        >
          <MicVocal />
        </Control>
      </div>
      <div>
        <Popover.Root>
          <Popover.Trigger aria-label="Adjust timing">
            <Clock3 />
          </Popover.Trigger>
          <Popover.Portal>
            <Popover.Content
              className="sample-menu timing-controls"
              align="end"
              sideOffset={7}
              collisionPadding={12}
            >
              {(["Global", "Word", "Line"] as const).map((type) => {
                const value =
                  type === "Global" ? track.offset : options.trims[type];
                function change(next: number) {
                  if (type === "Global") track.adjust(next);
                  else
                    update({
                      trims: {
                        ...options.trims,
                        [type]: Math.round(next * 10) / 10,
                      },
                    });
                }
                return (
                  <div key={type}>
                    <span>{type}</span>
                    <Control
                      label={type + " earlier"}
                      click={(e) => change(value - (e.shiftKey ? 0.5 : 0.1))}
                    >
                      <Minus size={14} />
                    </Control>
                    <output onDoubleClick={() => change(0)}>
                      {value.toFixed(1)}s
                    </output>
                    <Control
                      label={type + " later"}
                      click={(e) => change(value + (e.shiftKey ? 0.5 : 0.1))}
                    >
                      <Plus size={14} />
                    </Control>
                  </div>
                );
              })}
              <input
                aria-label="Global timing"
                type="range"
                min="-120"
                max="120"
                step=".5"
                value={track.offset}
                onChange={(e) => track.adjust(e.target.valueAsNumber)}
              />
              <div>
                −2min
                <button
                  onClick={() => {
                    track.adjust(0);
                    update({ trims: { Word: 0, Line: 0 } });
                  }}
                >
                  <RotateCcw size={12} /> Reset
                </button>
                +2min
              </div>
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>
        <Control
          label="Show lyrics earlier"
          click={(e) => track.adjust(track.offset - (e.shiftKey ? 0.5 : 0.1))}
        >
          <Minus />
        </Control>
        <output aria-label="Timing adjustment">
          {track.offset > 0 ? "+" : ""}
          {track.offset.toFixed(1)}s
        </output>
        <Control
          label="Show lyrics later"
          click={(e) => track.adjust(track.offset + (e.shiftKey ? 0.5 : 0.1))}
        >
          <Plus />
        </Control>
      </div>
    </div>
  );
}

function VocalTuning() {
  return (
    <details
      className="vocal-tuning"
      onToggle={(e) => {
        if (e.currentTarget.open)
          e.currentTarget.parentElement!.scrollTop =
            e.currentTarget.offsetTop - 10;
      }}
    >
      <summary>
        Fine-tune instrumental <ChevronDown size={14} />
      </summary>
      <form>
        {(
          [
            ["Vocal reduction", 50, 100, 1, 100, "%"],
            ["Stereo balance", -10, 10, 1, 0, "%"],
            ["Bass guard", 90, 300, 10, 110, " Hz"],
          ] as const
        ).map(([label, min, max, step, initial, unit]) => (
          <label key={label}>
            {label}
            <output defaultValue={initial + unit}>
              {initial}
              {unit}
            </output>
            <input
              type="range"
              min={min}
              max={max}
              step={step}
              defaultValue={initial}
              aria-label={label}
              onChange={(event) => {
                (
                  event.target.previousElementSibling as HTMLOutputElement
                ).value = event.target.value + unit;
              }}
            />
          </label>
        ))}
        <label>
          <input type="checkbox" /> Reduce reverb
        </label>
        <button type="reset">
          <RotateCcw size={12} /> Reset
        </button>
      </form>
    </details>
  );
}

function Line({
  index,
  active,
  options,
}: {
  index: number;
  active: boolean;
  options: PanelOptions;
}) {
  const effect = options.karaoke
    ? options.animation
    : options.gentle
      ? "gentle"
      : "steady";
  const render = (text: string) =>
    active && options.word ? <TimedWords text={text} effect={effect} /> : text;
  return (
    <>
      <strong lang={options.romanize ? "ja" : "en"}>
        {options.romanize ? translated[index] : render(lyrics[index])}
      </strong>
      {options.romanize && (
        <small lang="ja-Latn">{render(readings[index])}</small>
      )}
      {options.translate && (
        <span lang={options.romanize ? "en" : "ja"}>
          {options.romanize ? lyrics[index] : translated[index]}
        </span>
      )}
    </>
  );
}

export function PanelPreview({
  view,
  track,
  options,
  update,
  collapse,
  expand,
  dismiss,
  art = base + "cover.webp",
}: PanelProps) {
  const compact = view.endsWith("Compact");
  const immersive = view.startsWith("Immersive");
  const mini = view === "Mini Companion";
  const collapsed = view === "Collapsed preview";
  const { translate, romanize, karaoke, gentle } = options;
  const { index, time, seek, offset } = track;
  const trim = options.trims[options.word ? "Word" : "Line"];
  const [muted, setMuted] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [pinned, setPinned] = useState(false);
  const secondaryCount = Number(translate) + Number(romanize);
  const step = (compact ? 53 : 63) + (translate ? 24 : 0) + (romanize ? 27 : 0);
  const cover = (
    <div className="album">
      <img src={art} alt="" />
      <img src={art} alt="" />
    </div>
  );
  const song = (
    <div className="demo-song">
      {cover}
      <div className="song-details">
        <b>Afterglow</b>
        <span>Lyrical Originals</span>
        <input
          className="demo-progress"
          aria-label="Seek demo"
          type="range"
          min="0"
          max={duration}
          step=".01"
          defaultValue={time}
          aria-valuetext={timeLabel(time)}
          onChange={(e) => seek(e.target.valueAsNumber)}
        />
      </div>
      {immersive && (
        <Control
          label="Show panel controls"
          active={pinned}
          click={() => setPinned(!pinned)}
        >
          <ChevronDown size={15} />
        </Control>
      )}
      {mini && (
        <>
          <Control label="Expand Mini Companion" click={expand}>
            <ExternalLink size={14} />
          </Control>
          <Control
            label="Dismiss Mini Companion"
            click={dismiss ?? (() => setHidden(true))}
          >
            <X size={14} />
          </Control>
        </>
      )}
    </div>
  );
  const excerpt = (
    <motion.div
      key={index}
      className="excerpt"
      initial={{ opacity: 0.5, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Line active index={index} options={options} />
    </motion.div>
  );
  if (mini && hidden)
    return (
      <button className="restore-mini" onClick={() => setHidden(false)}>
        Show Mini Companion
      </button>
    );
  if (mini)
    return (
      <div className="demo-panel companion" data-preview={view}>
        {song}
        {excerpt}
      </div>
    );
  if (collapsed)
    return (
      <div
        className="demo-panel collapsed"
        data-preview={view}
        style={
          {
            "--cover": 'url("' + art + '")',
            minHeight: karaoke ? 64 : 78 + secondaryCount * 22,
          } as CSSProperties
        }
      >
        <div className="collapsed-title">
          <LyricalMark size={18} /> {karaoke ? "Karaoke active" : "Afterglow"}
        </div>
        {!karaoke && excerpt}
        <Control label="Expand lyrics" click={expand}>
          <ChevronDown size={18} />
        </Control>
      </div>
    );
  return (
    <div
      data-preview={view}
      className={cn(
        "demo-panel expanded",
        compact ? "compact" : "regular",
        immersive && "immersive",
      )}
      style={{ "--cover": 'url("' + art + '")' } as CSSProperties}
    >
      <div className="panel-heading">
        <LyricalMark />
        {karaoke ? "Karaoke" : <LyricalWordmark />}
        <Control label="Collapse lyrics" click={collapse}>
          <ChevronUp size={18} />
        </Control>
      </div>
      <div className="panel-interior">
        {immersive && (
          <div
            className="lyrical-waving-backdrop"
            aria-hidden="true"
            data-backdrop-mode={
              options.backdrop === "Theme waves"
                ? "css-theme-waves"
                : "css-orbs"
            }
            data-wave-style={options.wave.toLowerCase()}
            data-shader-style={options.backdrop.toLowerCase().replace(" ", "-")}
          >
            {options.backdrop === "Artwork waves" ? (
              <div className="lyrical-waving-orb-group">
                {["a", "b", "c"].map((k) => (
                  <img
                    key={k}
                    className={"lyrical-waving-orb lyrical-waving-orb-" + k}
                    src={art}
                    alt=""
                  />
                ))}
              </div>
            ) : options.backdrop === "Theme waves" ? (
              <div
                className="lyrical-waving-theme-wave-fallback"
                data-wave-style={options.wave.toLowerCase()}
              />
            ) : (
              <div className="lyrical-waving-static-gradient-fallback" />
            )}
            <div className="lyrical-waving-theme-tint" />
          </div>
        )}
        <div className={cn("track-block", pinned && "pinned")}>
          {song}
          <div className="dock-wrap">
            <div>
              <Dock options={options} update={update} track={track} />
            </div>
          </div>
        </div>
        {karaoke ? (
          <div className="karaoke-notice">
            <div>
              <MicVocal size={20} />
              <div>
                <b>Karaoke mode is on</b>
                <span>Lyrics are synced over the video.</span>
              </div>
              <button onClick={() => update({ karaoke: false })}>Exit</button>
            </div>
            <button
              role="switch"
              aria-checked={muted}
              aria-label="Reduce vocals"
              onClick={() => setMuted(!muted)}
            >
              {muted ? <MicOff size={16} /> : <Music size={16} />}
              <span>
                <b>Reduce vocals</b>
                <span>
                  {muted
                    ? "Turn off to restore the original mix"
                    : "Soften lead vocals in stereo songs"}
                </span>
              </span>
              <i />
            </button>
            {muted && <VocalTuning />}
          </div>
        ) : (
          <div className="panel-lyrics">
            {lyrics.map((text, n) => {
              const delta = n - index;
              if (Math.abs(delta) > 6) return null;
              return (
                <motion.button
                  key={text}
                  type="button"
                  aria-current={delta === 0 ? "true" : undefined}
                  initial={false}
                  animate={{
                    y: delta * step,
                    opacity:
                      delta === 0
                        ? 1
                        : Math.max(0.42, 0.82 - Math.abs(delta) * 0.12),
                  }}
                  transition={
                    gentle
                      ? { type: "spring", stiffness: 200, damping: 23 }
                      : { duration: 0.22 }
                  }
                  onClick={() => seek(n * lineTime + offset + trim)}
                >
                  <Line active={delta === 0} index={n} options={options} />
                </motion.button>
              );
            })}
          </div>
        )}
        <div className="source-info">
          <div>
            <div>
              Source{" "}
              <img src={base + (options.word ? "unison.png" : "lrclib.png")} alt="" />{" "}
              <b>{options.word ? "Better Lyrics Unison" : "LRCLIB"}</b>
            </div>
          </div>
          <a
            href="https://duckduckgo.com/?q=!ducky%20site%3Agenius.com%20Lyrical%20Originals%20Afterglow"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Search on Genius"
          >
            <img src={base + "genius.svg"} alt="" />
            Genius <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </div>
  );
}
