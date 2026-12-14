"use client";

import type { CSSProperties } from "react";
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

function speakText(text: string): void {
  if (!("speechSynthesis" in window)) {
    console.error("Speech synthesis is not supported in this browser.");
    return;
  }
  window.speechSynthesis.cancel(); // Cancel any ongoing speech

  const utterance: SpeechSynthesisUtterance = new SpeechSynthesisUtterance(
    text,
  );
  utterance.lang = "es-MX";

  //event listeners for debugging
  utterance.onstart = () => console.log("Speech started");
  utterance.onend = () => console.log("Speech finished");
  utterance.onerror = (event: SpeechSynthesisErrorEvent) => {
    console.error("Speech synthesis error:", event.error);
  };

  window.speechSynthesis.speak(utterance);
}

export default function WordCard({ emoji, es, en }: WordCardProps) {
  return (
    <button
      className={styles.card}
      onClick={() => {
        console.log(`The word "${es}" means "${en}" in English.`);
        speakText(es);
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
