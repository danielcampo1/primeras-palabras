# Primeras Palabras

A bilingual first-words app for young children. Tap a card and hear the word in Spanish, then in English.

**Live:** https://primeras-palabras.vercel.app

## Built with
Next.js, React, TypeScript, CSS Modules and the Web Speech API

## Choices I made
- Each card is a real `<button>`, so it works with a keyboard and a screen reader.
- Spanish text is marked `lang="es"` so assistive tech knows the language.
- Tapping a new card stops the last word, so fast taps don't pile up.

## Run it
    npm install
    npm run dev

## Next
More words, a highlight while a card is speaking, and automated accessibility tests.
