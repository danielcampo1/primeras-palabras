# Primeras Palabras — project brief for Claude Code

Read this first in every session. It describes what this app is, where it's going, and how Daniel wants to work on it.

## What this is

A bilingual Spanish/English "first words" app for two young kids. Big picture cards: tap one and hear the word in Spanish, then English.

- Live: https://primeras-palabras.vercel.app (Vercel, auto-deploys on every push to `main`)
- Repo: `primeras-palabras` on GitHub
- Stack: Next.js (App Router), TypeScript, React. No backend.

## It has two jobs

1. **A real thing for two toddlers.** It should be simple, calm and safe enough to hand a 1-year-old.
2. **Daniel's practice and portfolio project.** He's a front end developer (React, web accessibility, Playwright) building his TypeScript and Next.js skills. Hiring managers may read this repo, and he needs to be able to explain every line in an interview.

Because of job 2, see "How to work with Daniel" below. It matters as much as the code.

## Current state (Jan 1, 2027)

- Done: app scaffolded and deployed to Vercel.
- Done (Nov 18): two word cards on screen (🐕 Perro / Dog, 🐎 Caballo / Horse).
- Done (Nov 19): extracted a reusable `WordCard` component in `app/page.tsx` with typed props (`WordCardProps`: `emoji`, `es`, `en`, all strings). Card markup now exists once; `Home` renders `<WordCard />` twice with hardcoded props. Merged to `main` via PR #1 (squash merge).
- Done (Nov 23, Task 5): added `app/words.ts` with the exported `Word` type (`id`, `es`, `en`, `emoji`) and a `words: Word[]` array (perro, caballo, gato). `Home` renders cards with `words.map()` and `key={word.id}`. `WordCardProps` stays separate from `Word` (props ≠ data model). Adding a word now only means editing `words.ts`. Merged via PR #3.
- Concepts covered Nov 23: re-export (`export type { X } from`) vs import; React `key` is a prop name, the value comes from the data (`key={word.id}`, not a `key` field in the data); data model vs UI props; `tsc` prints nothing on success (`echo $?` → `0`).
- Done (Nov 24, Task 6): `WordCard` is a native `<button>`. The inner elements are `<span style={{ display: "block" }}>`, because a button only allows phrasing content. The emoji has `aria-hidden="true"` and the Spanish word has `lang="es"`. A visually hidden comma (the `visuallyHidden: CSSProperties` const in `page.tsx`) gives the accessible name "Perro, Dog". We chose that over `aria-label` so `lang="es"` still applies. Verified in the DevTools Accessibility pane and with VoiceOver; Chrome + VoiceOver didn't switch to a Spanish voice (a screen reader/voice limitation, not markup). Merged via PR #4 with a one-line squash message. Old branches deleted.
- Concepts covered Nov 24: why `<button>` beats `<div onClick>` (focus, Enter/Space, role); phrasing content; `aria-hidden` removes from the accessibility tree only; the 3 ways to hide (aria-hidden / visually hidden / display:none); reading "Type X is not assignable to type Y" (you gave X, it wants Y); literal widening (`"absolute"` → `string`) fixed by annotating `CSSProperties` (find the type by hovering the prop); `import type` is erased at build; `git branch -D` is needed after squash merges.
- Done (Nov 29–Dec 2, Task 7): card and layout styles live in `app/page.module.css` (`.card`, `.card:focus-visible`, `.grid`); the `<span>` styles are still inline in `page.tsx`. Focus: `outline: 10px solid green` + `outline-offset: 5px` on `:focus-visible` (outline, not border, so nothing shifts; green passes 3:1 on light 5.1:1 and dark 3.9:1, purple failed dark at 2.1:1). `.card` has `position: relative` so the hidden comma anchors to its card. `.grid`: `min-height: 100vh`, 1 column by default, `@media (min-width: 600px)` → `1fr 1fr`, `gap: 30px`, `padding: 20px` (more than the outline's 15px reach, so it isn't clipped on phones). Also fixed `next.config.ts`: the Turbopack rule `"*.css"` (with `as: "*.css"`) matched `page.module.css` and turned it into global CSS, so `styles` was `{}`; narrowed it to `"globals.css"`. Verified with Tab, light/dark emulation, DevTools device mode (iPhone SE: 1 column, no horizontal scroll), and on Daniel's phone. Merged via PR #5 with a one-line squash message.
- Concepts covered Nov 29–Dec 2: type selector (`card`) vs class selector (`.card`); CSS Modules only export class selectors and are typed `{ [key: string]: string }`, so TS can't catch a missing class; "no error, wrong output" → check rendered HTML, then `console.log(styles)`; Turbopack `rules` globs match file names; specificity before source order (convention: base state, then `:focus-visible`); `border` is part of the box and moves layout, `outline` sits on top, and `outline-offset` only affects outlines; shorthands reset only their own longhands (`outline` doesn't reset `outline-offset`); `position: static`/`relative`/`absolute` (relative = anchor for absolute children); WCAG 3:1 non-text contrast depends on luminance, not hue; CSS nesting from a misplaced brace (`.card { .grid {} }` means `.card .grid`); CSS comments don't nest; lengths need units (`600` → invalid media query, silently ignored); `grid-template-columns`: number of values = number of columns, `fr` = share of leftover space (`2fr` is still one column); DevTools only shows a media query's rules while it matches; `box-sizing: border-box` keeps padding inside `100vh`.
- Done (Dec 14, Task 8): merged via PR #6 as "Speak the Spanish word when a card is tapped". `WordCard` moved to its own Client Component `app/WordCard.tsx` (`"use client"`). We split out only the card instead of marking the whole page `"use client"`, so `page.tsx` stays a Server Component. Module-level `speakText(text: string)` checks `"speechSynthesis" in window`, runs `speechSynthesis.cancel()` (so rapid taps don't queue), creates a `SpeechSynthesisUtterance` with `lang = "es-MX"`, logs `onerror`, then `speak()`. `onClick={() => speakText(es)}`. Debug logs removed. Also added `allowedDevOrigins: ["192.168.1.10"]` to `next.config.ts`: Next 16 blocks dev resources from other devices, so on the phone the cards rendered but taps did nothing (JS never loaded). The warning was in `.next/dev/logs/next-development.log`. `tsc` and lint pass.
- Concepts covered Dec 14: Server vs Client Component boundary (keep `"use client"` as low in the tree as possible); type inference (`const u = new X()` is already `X`) and contextual typing (`onerror = (event) => …` gets its type from `onerror`); annotate at boundaries (parameters, exported data, literals TS would widen like `CSSProperties`), not where TS already knows; reading `getaddrinfo ENOTFOUND` (check the `hostname:` value: a stray comma in `-H 0.0.0.0,`); `0.0.0.0` means "listen on all interfaces", it isn't a URL to visit, so the phone uses the Mac's LAN IP (`ipconfig getifaddr en0`); private IPs (`192.168.x.x`) are safe to commit but machine-specific; a squash merge folds separate commits (like the `allowedDevOrigins` one) into one.
- Done (Dec 16–21, Task 9 part 1): merged via PR #7 as "Say the English word after the Spanish one". Tapping a card says Spanish, then English. `speakText` became `speakWord(es, en)`: after `cancel()` it creates two utterances (`es-MX` and `en-US`, both `rate = 0.9`, `pitch = 1.2` "for toddlers"), sets `onerror = handleSpeechError` on both, then calls `speak(spanish)` and `speak(english)` last. We chose the browser's queue over chaining `speak(english)` inside `spanish.onend`: `cancel()` empties the whole queue, so a tap on another card drops the old English word too, with no timer to clean up. The queue's natural gap between the words sounded fine, so there's no explicit pause. `handleSpeechError(event: SpeechSynthesisErrorEvent)` is a module-level guard clause: it returns early for `"interrupted"`/`"canceled"` (caused by our own `cancel()`), otherwise `console.error`. `tsc` and lint pass. Verified Dec 21: rapid taps (🐕 → 🐈 → 🐴) play only the last card with a clean console, and commenting out `cancel()` made all three queue in full (the test can fail); Enter and Space both play both words (native `<button>`); iPhone Safari plays both words with an `es-MX` voice; live Vercel URL checked on the phone.
- Concepts covered Dec 16: `speechSynthesis` is a queue, and `cancel()` clears all of it, while chaining in `onend` puts work outside the queue where `cancel()` can't reach it; `cancel()` fires `onerror` with `"interrupted"` (mid-speech) or `"canceled"` (still queued); "clean console" = no red or yellow from our code during normal use, and expected events must not log as errors; don't delete error handling to quiet the console, filter it; guard clause (early `return`, no `else`); `event.error` is a string-literal union (`SpeechSynthesisErrorCode`), so typos fail `tsc`; a function is a value: `onerror = handleSpeechError` (pass it) vs `handleSpeechError(event)` (call it now); an arrow wrapper is only needed to pass your own arguments (`onClick={() => speakWord(es, en)}`); a standalone function's parameter needs an annotation (no context, and `strict` rejects implicit `any`), unlike an inline `onerror` arrow; PascalCase is for components, camelCase for functions; ESLint `no-unused-expressions` caught leftover `spanish.onstart;` lines; set up handlers before `speak()`.
- In progress (Dec 21–Jan 1, Task 9 part 2, branch `feature/playing-highlight`): Steps 1–3 of 4 done. `WordCard` has `const [isPlaying, setIsPlaying] = useState(false)` (type inferred as `boolean`), and the class is `styles.card + (isPlaying ? ` ${styles.playing}` : "")`, with the space inside the ternary so there's no trailing space. `speakWord(es, en, onStart, onDone)` takes two `() => void` callbacks; `WordCard` passes `() => setIsPlaying(true)` and `() => setIsPlaying(false)`. `spanish.onstart = onStart` and `english.onend = onDone`, so the highlight is one steady span with no blink between the words. Both `onerror` handlers are arrows that call `handleSpeechError(event)` and then `onDone()`, because a card cut off by `cancel()` fires `onerror`, not `onend`. `.playing` in `page.module.css` is still a placeholder: `background-color: #fff3b0` (soft yellow) plus `color: #171717` (dark mode text is `#ededed`, unreadable on yellow). `tsc` and lint pass. Checked in the browser: one card goes on and off with the speech, fast taps across cards leave only the last one yellow, and a fast double tap on one card stays yellow until the words finish. Not yet tested on the iPhone.
- Concepts covered Dec 21: verify with a test that can fail (comment out `cancel()` and hear the queue); a native `<button>` gives Enter/Space for free; `useState` returns a `[value, setter]` pair (array destructuring), and its type is inferred from the initial value; `useState` is a value import, not `import type`, and an inline `type` modifier marks one name type-only; conditional `className` with a ternary; choosing a highlight colour: red signals danger, avoid green (it's the focus colour), and set text `color` with the background so dark mode stays readable.
- Concepts covered Jan 1: callbacks as parameters (`speakWord` is module-level and can't see `setIsPlaying`, so the component hands it functions); the function type `() => void`; `onDone` (hand it over, someone calls it later) vs `onDone()` (call it now); an arrow delays a call, and is needed when a handler has to do two things; the browser calls event handlers, we only register them; clean up on every way out (`onend` and `onerror`).
- Next (Task 9 part 2, Step 4): settle the final calm styling for `.playing`. First action: open DevTools and check the `.playing` text contrast with the colour picker in light and dark. Wrap any scale animation in `prefers-reduced-motion`. Then repeat the fast-tap tests on the iPhone (Safari may handle cancelled speech differently), and open the PR. Backlog reminder: `.playing` should move to `WordCard.module.css` along with `.card`.

### Workflow habits now in use

- One feature branch per task; push WIP to the branch, never broken code to `main` (Vercel auto-deploys `main`).
- Review your own diff (`git diff main`) before opening a PR.
- Merge via GitHub PR with **squash and merge**; trim the squash commit message to one clear line.
- Check types with `npx tsc --noEmit` (or `npm run build`) before merging.
- Run `npm run lint` along with `npx tsc --noEmit` before opening a PR.
- Merge only when `main` would be better, or at least no worse. No regressions to the live app.
- Every commit on `main` should work. That's why we squash merge: the step-by-step history stays in the PR.
- Commit messages are imperative: they should complete "This commit will…" (e.g. "Add words list", not "added words list").
- PR description: what changed, why, and how it was checked.
- After merging: delete the branch, `git checkout main && git pull`, then check the live Vercel URL. That's the real "done".
- Never rewrite `main`'s history to fix cosmetic issues (like a messy squash message). Do better next time.

### Cleanup backlog

- Tailwind is still installed (`globals.css` import + `package.json`) even though the brief says no Tailwind. Remove it in a small dedicated task. Also remove the `turbopack.rules` entry in `next.config.ts` and the Tailwind classes in `layout.tsx` (`h-full`, `antialiased`, `min-h-full flex flex-col`). Tailwind's preflight is what sets `box-sizing: border-box`; `.grid` relies on it (`min-height: 100vh` + padding), so add `*, *::before, *::after { box-sizing: border-box; }` to `globals.css` when removing it.
- `WordCard.tsx` imports `page.module.css`, so the component depends on the page's stylesheet. Move `.card` and `.card:focus-visible` into a matching `app/WordCard.module.css`; `.grid` stays in `page.module.css`.

### Roadmap (one task per block)

**Dec 6 milestone:**

5. ~~`app/words.ts` + render with `.map()`~~ ✅ Nov 23
6. ~~Card is a `<button>` with an accessible name, `lang="es"` and the emoji `aria-hidden`~~ ✅ Nov 24
7. ~~Grid layout (1–2 per row on a phone) + visible focus outline~~ ✅ Dec 2
8. Tap to say the Spanish word (`speechSynthesis`) ← next
9. Then English after a pause, with a "playing" highlight

**Can slip to the following week:**

10. `prefers-reduced-motion`; remove Tailwind
11. ~~Update the README~~ ✅ Dec 30; grow to 12 words

## Milestones

| By         | Goal                                                                                       |
| ---------- | ------------------------------------------------------------------------------------------ |
| Sun Jan 10 | "Playing" highlight merged (Task 9 part 2); fully usable by keyboard and screen reader      |
| Sun Jan 17 | v1: 12 cards, in the kids' hands on a phone                                                |
| Sun Jan 31 | Playwright + axe-core tests passing in GitHub Actions on every push                        |

## What v1 looks like

- A grid of large word cards. On a phone, 1 or 2 per row.
- Each card: a big picture (emoji for now), the Spanish word large, the English word smaller under it.
- Tapping a card plays the word in Spanish, a short pause, then English. The card shows it's "playing" (gentle highlight or scale; no flashing).
- No menus, no text needed to use it, no links out, no ads, no sign-in.

### Audio plan

- **Phase 1:** browser `speechSynthesis` (Web Speech API) with a Spanish voice (`es-MX` or `es-US`) and an English voice (`en-US`). Daniel built a Speech-to-Text feature with the Web Speech API at HMH, so this connects to work he can talk about.
- **Phase 2 (after v1):** family-recorded MP3s in `public/audio/` (`perro.es.mp3`, `perro.en.mp3`), falling back to speech synthesis when a file is missing.

### Data model (starting point)

```ts
export type Word = {
  id: string; // "perro"
  es: string; // "Perro"
  en: string; // "Dog"
  emoji: string; // "🐕"
  audio?: { es?: string; en?: string }; // phase 2 file paths
};
```

Suggested first 12 words: perro, gato, pelota, leche, agua, mamá, papá, carro, casa, libro, manzana, pájaro.

## Accessibility (non-negotiable; it's Daniel's specialty)

- Each card is a real `<button>`, not a clickable `div`.
- Accessible name reads both words, e.g. "Perro, dog". The emoji is `aria-hidden="true"`.
- Spanish text has `lang="es"`.
- Visible focus outline; full keyboard use (Tab, Enter, Space).
- Touch targets at least 88px for toddler hands; WCAG 2.1 AA colour contrast.
- Respect `prefers-reduced-motion`.
- Tests: Playwright + `@axe-core/playwright`, zero violations, run in GitHub Actions.

## Out of scope for v1

Accounts, a backend or database, analytics or tracking, quizzes and scores, paid features, heavy animation, a UI library. Ideas for later go in a "Later" list in the README, not into the code.

## Code conventions

- Put types at the top of the file, before the code that uses them.
- Name things for what they are, not for the first examples (`emoji`, not `animal`; a 🚗 isn't an animal).
- Props: destructure them in the function signature and type them with a named `type XProps`.
- Next.js here is v16. Check `node_modules/next/dist/docs/` before following online tutorials (see AGENTS.md).

## How to work with Daniel

- **Claude is read-only by default.** Daniel types and commits all code. Claude reads, reviews and coaches, and only edits files when Daniel explicitly approves a specific change.
  - Exception: during `/end-block`, Claude may update the Current state section of CLAUDE.md, and Daniel reviews it before committing.
  - Exception: when Daniel asks, Claude may make small text-only edits itself in Markdown files (README, CLAUDE.md): wording, typos, outdated notes. Never app code, styles, config or dependencies. Claude shows the diff, and Daniel reviews and commits it.
  - This repo is public. Never write names, ages or other personal details about the kids in it.
- **Claude may run in the cloud and only sees what's pushed to GitHub.** To get a review of in-progress or broken code, push it to the feature branch as WIP.
- **Act like a senior engineer reviewing a PR:** ask guiding questions, explain the _why_ and the trade-offs, and give the direct answer only when Daniel is stuck or asks.
- **Coach first, then code.** Daniel works in 45-minute blocks around his kids, each with one goal. Help him finish that goal, and prefer explaining and giving small hints over writing whole files. When you do write code, keep it short and explain what each part does so he can explain it himself.
- **Explain TypeScript errors in plain words** before suggesting a fix.
- **One small step at a time**, with a clear "done" at the end, ideally something he can see in the browser.
- **No new dependencies without asking.** Keep styling plain (inline styles or CSS Modules); no Tailwind or component libraries for now.
- **Small commits** with clear messages ("Add words list and render cards from it").
- Keep the README current: what the app is, how to run it, and the key decisions (why `<button>`, why `lang="es"`, why speech synthesis first).

## Interview stories (lessons learned)

- **"Make sure your test can fail."** Testing a TypeScript prop with `es="5"` passed because `"5"` is a string. `es={5}` (a number) correctly failed.
- **"Change something obvious and see what moves."** Used this to find which of two identical cards came from the new component.
- **"No error, wrong output: check what actually rendered."** CSS Module styles didn't apply; the button had no `class` attribute, which traced back to a Turbopack rule (`"*.css"`) that matched more files than intended and treated the module as global CSS. Fixed by narrowing it to `globals.css`.
- **"Clean up on every way out, not just the happy path."** Tapping several cards quickly left the earlier ones highlighted. Speech can end two ways: it finishes (`onend`), or our own `cancel()` cuts it off (`onerror`). Only `onend` turned the highlight off, so `onerror` now calls `onDone` too.
- **Squash vs. regular merge:** chose squash so every commit on `main` works and `git bisect` stays useful.
