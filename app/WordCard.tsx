"use client";

import { useState, type CSSProperties } from "react";
import styles from "./page.module.css";

type WordCardProps = {
  emoji: string;
  es: string;
  en: string;
};

const visuallyHidden: CSSProperties = {
  position: "absolute", // take it out of the layout so it doesn't take up space
  width: "1px", // shrink it to almost nothing…
  height: "1px",
  overflow: "hidden", // …and clip anything that spills out
  clip: "rect(0 0 0 0)", // older way to clip it to zero
  whiteSpace: "nowrap", // stop the text wrapping into a tall 1px column
  margin: "-1px", // pull it fully out of view
  padding: 0,
  border: 0,
};

function handleSpeechError(event: SpeechSynthesisErrorEvent): void {
  if (event.error === "interrupted" || event.error === "canceled") {
    return;
  }
  console.error("Speech synthesis error:", event.error);
}

function speakWord(
  es: string,
  en: string,
  onStart: () => void,
  onDone: () => void,
): void {
  if (!("speechSynthesis" in window)) {
    console.error("Speech synthesis is not supported in this browser.");
    return;
  }
  window.speechSynthesis.cancel();

  const spanish = new SpeechSynthesisUtterance(es);
  // adjusted rate and pitch for better tone for toddler
  spanish.rate = 0.9;
  spanish.pitch = 1.2;
  spanish.lang = "es-MX";

  const english = new SpeechSynthesisUtterance(en);
  // adjusted rate and pitch for better tone for toddler
  english.rate = 0.9;
  english.pitch = 1.2;
  english.lang = "en-US";

  spanish.onerror = (event) => {
    handleSpeechError(event);
    onDone();
  };
  english.onerror = (event) => {
    handleSpeechError(event);
    onDone();
  };

  spanish.onstart = onStart;
  english.onend = onDone;

  window.speechSynthesis.speak(spanish);
  window.speechSynthesis.speak(english);
}

export default function WordCard({ emoji, es, en }: WordCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  return (
    <button
      className={styles.card + (isPlaying ? ` ${styles.playing}` : "")}
      onClick={() => {
        speakWord(
          es,
          en,
          () => setIsPlaying(true),
          () => setIsPlaying(false),
        );
      }}
    >
      <span style={{ fontSize: "8rem", display: "block" }} aria-hidden="true">
        {emoji}
      </span>
      <span style={{ fontSize: "3rem", display: "block" }} lang="es">
        {es}
      </span>
      <span style={visuallyHidden}>,</span>
      <span style={{ fontSize: "3rem", display: "block" }}>{en}</span>
    </button>
  );
}
