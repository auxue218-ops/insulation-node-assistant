# 保温节点识图助手 (Insulation Node Assistant)

An open-source web tool that helps beginners read exterior-wall insulation detail drawings.

Upload a detail screenshot (parapet, bay window, window head/sill, facade line such as XT-04), and the assistant identifies components by their leader lines first — insulation layer, PVC eagle beak, drip / anti-streak strip, window frame, composite insulation formwork — then explains continuity, wrapping, and termination in plain language.

## Why

Plan views hide vertical insulation continuity. Detail drawings are where beginners get stuck: similar-looking components (eagle beak vs. drip) sit in different positions, and guessing from experience leads to wrong conclusions. This tool enforces a reading order:

1. Identify leader-line endpoints before naming a component.
2. Trace the insulation line: is it interrupted, does it wrap the corner/opening, how is it terminated?
3. Separate what the drawing explicitly shows from inference.

## Features

- Image upload with side-by-side annotation checklist
- Built-in knowledge cards for common nodes: window head XT line, bay window, parapet/roof junction, sill external corner
- Optional Grok API integration for vision-based explanation (bring your own API key; key stays in your browser)
- Demo mode works without any API key

## Usage

Open `index.html` in a browser. No build step.

To enable AI explanation, paste your Grok API key in the settings field. The key is stored only in your browser's local storage and sent only to the Grok API endpoint you configure.

## Roadmap

- DXF annotation extraction (text, line codes such as XT-04, dimensions)
- Quantity estimation for facade lines, eagle beaks, and drip strips
- More node templates: AC platform, canopy root, balcony slab edge

## License

MIT
