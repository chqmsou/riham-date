# For Riham ❤️

A premium, five-step interactive romantic experience built with Next.js 15 (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Adding your own content

**Photos (Step 3 gallery)**
Drop images into `public/images/gallery/` and update `src/lib/constants.ts` → `GALLERY` array, adding an `image: "/images/gallery/your-photo.jpg"` field per item, then swap the placeholder gradient card in `src/components/steps/StepGallery.tsx` for a Next.js `<Image>` tag pointing at that path.

**Background music**
Add an mp3 file at `public/audio/romantic-song.mp3`. The site starts muted (browsers block autoplay-with-sound) — the visitor taps the speaker icon top-right to turn it on.

**Wording**
All copy — the welcome text, the long love message, the question, and the success message — lives in `src/lib/constants.ts`.

## Project structure

```
src/
  app/
    layout.tsx        Root layout, fonts, SEO metadata
    page.tsx           Renders <Experience />
    globals.css         Design tokens & glass utility classes
  components/
    Experience.tsx       Step state machine + transitions
    GlassCard.tsx         Shared glassmorphism card
    FloatingHearts.tsx    Ambient background hearts
    HeartbeatSignature.tsx  Signature ECG-into-heart motif
    LoadingScreen.tsx
    MusicToggle.tsx
    ProgressDots.tsx
    ConfettiBurst.tsx
    steps/
      StepWelcome.tsx
      StepMessage.tsx
      StepGallery.tsx
      StepQuestion.tsx
      StepSuccess.tsx
  hooks/
    useTypewriter.ts
    useBackgroundAudio.ts
  lib/
    constants.ts        All copy + gallery data lives here
```

## Notes

- Fully responsive from small phones up to desktop.
- Respects `prefers-reduced-motion`.
- The question step's NO button dodges the cursor/tap and the YES button grows a little with every dodge.
- `robots: { index: false }` is set in metadata since this is a private page, not meant for search engines.
