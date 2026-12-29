import { Fragment, type CSSProperties } from "react";
import { wordTimings } from "@/lib/track";

export type KaraokeMotion = "Classic" | "Modern" | "No animation";
export type Overlay = "Classic" | "Subtitle card" | "Glass card";
export function TimedWords({
  text,
  effect,
}: {
  text: string;
  effect: "gentle" | "steady" | KaraokeMotion;
}) {
  return (
    <span className="timed-words" data-effect={effect}>
      {wordTimings(text).map(({ word, start, span }, index) => (
        <Fragment key={index}>
          {index > 0 ? " " : null}
          <span
            className="timed-word"
            style={{ "--from": start, "--span": span } as CSSProperties}
          >
            {word}
          </span>
        </Fragment>
      ))}
    </span>
  );
}
