import { words } from "./words";
import styles from "./page.module.css";
import WordCard from "./WordCard";

export default function Home() {
  return (
    <main className={styles.grid}>
      {words.map((word) => (
        <WordCard key={word.id} emoji={word.emoji} es={word.es} en={word.en} />
      ))}
    </main>
  );
}
