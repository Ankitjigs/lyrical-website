import { base } from "@/lib/config";
import { useState, type KeyboardEvent } from "react";
import { Dialog, ToggleGroup } from "radix-ui";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import { tour, groups, type Group } from "@/lib/tour";
import "../styles/tour.css";

export default function ProductTour() {
  const [group, setGroup] = useState<Group>("Panels");
  const [index, setIndex] = useState(0);
  const screens = tour[group];
  const [id, title, detail] = screens[index];
  const src = base + "tour/" + id + ".webp";
  const move = (step: number) =>
    setIndex((i) => (i + step + screens.length) % screens.length);
  function navigate(event: KeyboardEvent) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    }
  }
  const pager = (
    <div className="tour-pager">
      <button
        className="icon"
        aria-label="Previous screenshot"
        onClick={() => move(-1)}
      >
        <ArrowLeft size={17} />
      </button>
      <span>
        {String(index + 1).padStart(2, "0")} <i /> {screens.length}
      </span>
      <button
        className="icon"
        aria-label="Next screenshot"
        onClick={() => move(1)}
      >
        <ArrowRight size={17} />
      </button>
    </div>
  );
  return (
    <section
      id="tour"
      className="wrap section tour"
      aria-labelledby="tour-title"
    >
      <div className="tour-heading">
        <div>
          <span className="eyebrow">Product tour</span>
          <h2 id="tour-title">
            Inside <em>Lyrical.</em>
          </h2>
        </div>
        <ToggleGroup.Root
          className="choices"
          type="single"
          aria-label="Screenshot group"
          value={group}
          onValueChange={(v) => {
            if (v) {
              setGroup(v as Group);
              setIndex(0);
            }
          }}
        >
          {groups.map((g) => (
            <ToggleGroup.Item key={g} value={g}>
              {g}
            </ToggleGroup.Item>
          ))}
        </ToggleGroup.Root>
      </div>
      <div className="tour-body">
        <div className="tour-info">
          <div className="tour-caption" aria-live="polite" aria-atomic="true">
            <h3>{title}</h3>
            <p>{detail}</p>
          </div>
          <ToggleGroup.Root
            className="tour-list"
            type="single"
            aria-label={group + " screenshots"}
            value={id}
            onValueChange={(value) => {
              if (value) setIndex(screens.findIndex((s) => s[0] === value));
            }}
          >
            {screens.map(([key, label]) => (
              <ToggleGroup.Item key={key} value={key}>
                {label}
              </ToggleGroup.Item>
            ))}
          </ToggleGroup.Root>
        </div>
        <Dialog.Root>
          <div className="tour-frame" onKeyDown={navigate}>
            <Dialog.Trigger
              className="tour-zoom"
              aria-label={"Enlarge " + title}
            >
              <img
                key={id}
                loading="lazy"
                src={src}
                alt={title + " in the Lyrical extension"}
              />
              <span>
                <Expand size={17} />
              </span>
            </Dialog.Trigger>
            <div className="tour-foot">
              <span>Extension screenshot</span>
              {pager}
            </div>
          </div>
          <Dialog.Portal>
            <Dialog.Overlay className="tour-overlay" />
            <Dialog.Content className="tour-lightbox" onKeyDown={navigate}>
              <div>
                <Dialog.Title aria-live="polite">{title}</Dialog.Title>
                {pager}
                <Dialog.Close className="icon" aria-label="Close screenshot">
                  <X size={20} />
                </Dialog.Close>
              </div>
              <div className="tour-scroll" key={id}>
                <img src={src} alt={title + " in Lyrical"} />
              </div>
              <Dialog.Description>{detail}</Dialog.Description>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </section>
  );
}
