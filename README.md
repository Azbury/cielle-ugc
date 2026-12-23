# Ci Elle: UGC creator portfolio

A one-page portfolio site for Chlorine Mae Pobre (Ci Elle), a UGC creator who makes short vertical videos for brands. Built with Vue 3 and Vite.

> In progress: the videos and contact links are still to come, and some of the text is a draft.

## Highlights

- **Editable content in one file.** Text, videos, services and links live in [`src/content.js`](src/content.js), so the page can be updated without touching the components.
- **Hero framed for each screen shape.** The same photo is repositioned with CSS for wide, upright and small screens, so her face stays clear of the menu and text.
- **Readable text over a photo.** A gradient darkens the areas behind the menu and text and stays almost clear over the face.
- **Header that adapts.** It is transparent over the photo and turns solid once you scroll. On phones it scrolls away with the page.
- **Swipeable videos on phones.** The video grid becomes a horizontal row using CSS scroll snap, with no carousel library.
- **Self-hosted fonts.** No requests to third-party font services.

## Run it

Needs Node 22.18+ or 24.12+.

```sh
npm install
npm run dev
```

| Command           | What it does                       |
| ----------------- | ---------------------------------- |
| `npm run build`   | Builds the site into `dist`        |
| `npm run preview` | Serves the built site locally      |
| `npm run lint`    | Runs Oxlint and ESLint, with fixes |
| `npm run format`  | Formats `src` with Prettier        |

## Structure

```
src/
  content.js               Text, videos, services and links
  App.vue                  Page layout and hero
  components/WorkCard.vue  One video card
  style.css                Colours, type and shared styles
public/images              Photos
```

## Photos and videos

The photos and videos show a real person. Please don't reuse them.
