# Simple Reader: A2, Unit 4, Lesson 2 (Restaurant Complaints)

## Run locally
    python3 -m http.server 8000
Open http://localhost:8000/reader.html. No build step. Internet is needed for the reader's Tailwind CDN, fonts and videos.

## Structure
- `reader.html`: original reader; only `slideData` changed
- `unit-4/slide-N.html`: one small shell per slide
- `unit-4/assets/content.js`: all lesson text
- `unit-4/assets/lesson.js`: reusable renderers and reader hooks (`setTheme`, `resetSlide`, `stopSlideAudio`)
- `unit-4/assets/lesson.css`: shared responsive styles, light and dark
- `chapter-0/`: original sample slides, untouched

## Decisions
- Vanilla HTML, CSS and JS; no new dependencies.
- Wordwall activities are rebuilt natively (tap or drag, keyboard friendly).
- Audio uses the browser's speech synthesis, so voices vary by device.
- Activities reset when you revisit a slide, following the reader's `resetSlide` hook. The email draft is saved.

## Videos
Set `video.id` (the YouTube ID) in `content.js`. Both lesson videos are set.
