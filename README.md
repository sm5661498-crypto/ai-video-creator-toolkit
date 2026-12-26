# AI Video Creator Toolkit

A small open-source, offline-first toolkit for Hindi short-video creators. It turns a script into a shot plan using deterministic templates, without external AI calls.

## Quick start
1. Download/extract the folder and open `index.html` in a modern browser.
2. Add a title, story, optional character description, scene count, duration, visual style and aspect ratio.
3. Generate the plan. Download the image/video prompts as TXT and estimated subtitles as SRT.
4. Review and edit the prompts and subtitle timing against the actual voiceover before publishing.

## Features
- Hindi sentence-aware splitting, with up to 30 requested scenes (fewer when there are fewer sentences).
- Consistent character descriptions, common shot types, image prompts and camera-motion templates.
- Suggested caption and general hashtags (not live trending data).
- Estimated SRT timings proportional to character count.
- Offline operation, no account or API key required.

This is a starter project, not a generative AI or video renderer. Prompt quality depends on the original story, and SRT timing should be checked manually.

## Development
Open `index.html` with `toolkit.js` in the same folder. Run core tests with a recent Node.js version:

```sh
node --test toolkit.test.js
```

## योगदान / Contribution
Use the toolkit for real projects. Report reproducible issues and share anonymized examples. Review changes, add tests, and document behavior. Do not post private stories, emails, API keys, or account credentials.

## License
MIT. See LICENSE.
