# Ci Elle: UGC creator portfolio

A one-page portfolio site for Chlorine Mae Pobre (Ci Elle), a UGC creator who makes short vertical videos for brands. Built with Vue 3 and Vite.

> In progress: the videos, product photos and contact links are still to come, and some of the text is a draft.

## Highlights

- **Editable content in one file.** Text, videos, photos, services and links live in [`src/content.js`](src/content.js), so the page can be updated without touching the components.
- **Hero built like a post.** A photo slideshow and her intro play on a phone made with CSS, with no carousel library.
- **Videos in phone frames.** The frames are plain CSS around a normal video player.
- **Header that adapts.** It stays at the top as you scroll, and on phones the links sit behind a menu button.
- **Videos that stack on phones.** Four across on larger screens, one under another on phones.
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
  content.js               Text, videos, photos, services and links
  App.vue                  Page layout and hero
  components/AboutMe.vue   Photo prints on a ribbon, and her intro
  components/ServiceList.vue  Her services, each with an animated drawing
  components/RingLight.vue  The ring light drawing beside that list
  components/WorkCard.vue  One video card in a phone frame
  components/ContactFooter.vue  Her photo, and an envelope with her email and social links
  components/SocialLinks.vue  Social and email icons in the hero
  components/ContactIcon.vue  The icons both of those use
  components/HeroPhone.vue  The phone in the hero
  components/RibbonBow.vue  The ribbon on that phone
  components/UnboxingArt.vue  The animated gift box in the hero
  style.css                Colours, type and shared styles
  motion.css               Drawing animations, played on scroll by directives/inView.js
public/hero-images        Slideshow photos
public/about              Photos for the About section
public/images             Product photos, video covers and the footer photo
```

## Photos and videos

The photos and videos show a real person. Please don't reuse them.
