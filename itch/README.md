# Publishing Space Cat on itch.io

## 1. Build the upload
```
./itch/build.sh          # → itch/space-cat.zip
```
To refresh the cover and screenshots after visual changes: `node itch/capture.js` (needs Playwright).

## 2. Create the project (itch.io → Upload new project)

| Field | Value |
|---|---|
| Title | Space Cat |
| Short description / tagline | Hop a little astronaut cat across 100 levels of crumbling space platforms. |
| Classification | Games |
| Kind of project | HTML |
| Release status | Released |
| Pricing | No payments, or "Donate" |
| Uploads | `space-cat.zip` → tick **This file will be played in the browser** |
| Embed options | Viewport **960 × 640**, tick **Mobile friendly** (orientation: Default), tick **Fullscreen button**, leave "Automatically start on page load" on |
| Frame options | Leave **Enable scrollbars** unticked (the game never scrolls) |
| Genre | Puzzle |
| Tags | `puzzle`, `cute`, `cats`, `space`, `logic`, `casual`, `minimalist`, `singleplayer`, `touch-friendly`, `relaxing` |
| AI generation disclosure | Answer honestly for how the game was made |
| Inputs | Keyboard, Mouse, Touchscreen |
| Accessibility | Interactive tutorial; no reading required beyond short intros |
| Average session | A few minutes (per level); hours for the whole journey |
| Languages | English |
| Cover image | `itch/cover.png` (1260 × 1000, the 630 × 500 ratio) |
| Screenshots | everything in `itch/screenshots/` |

Page theme suggestion: background `#130f27`, text `#f4efff`, links `#ffd66b`, buttons `#ff9c6b`.

## 3. Page description
The description field is a rich-text editor and does **not** understand Markdown. Use `description.html`
(replace YOUR NAME first) in one of two ways:
- **Paste as HTML:** in the description editor's toolbar, click the HTML / source-code button (`</>`),
  paste the file's contents, then click it again to go back to the normal view.
- **Copy-paste rendered text:** open `description.html` in a browser, select all (Ctrl/Cmd+A), copy,
  and paste into the description field. Headings, bold and lists come across intact.

## 4. Before you hit publish
- Play it once from the itch page itself (draft mode) on a phone and on a computer.
- Save data lives in the browser's local storage on itch's domain: clearing site data resets progress.
