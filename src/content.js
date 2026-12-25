// Everything Chlorine Mae might want to change lives in this file.
// Anything left as '' shows a marked placeholder (or stays hidden) on the site.

export const profile = {
  handle: 'Ci Elle',
  firstName: 'Chlorine',
  restOfName: 'Mae Pobre',
  role: 'UGC creator',
  intro:
    'Creating authentic, engaging content that makes people stop scrolling and start connecting',
  about: [
    'I’m a 29-year-old UGC creator based in Philadelphia, passionate about creating authentic, engaging content that connects with audiences.',
    'With a love for beauty, fashion, and food, I bring creativity and attention to detail to every project. From brainstorming concepts and planning shoots to filming and editing, I handle every step of the creative process myself.',
    'I’ve built a growing community of over 10,000 followers on TikTok, where I share content that reflects my personality, creativity, and passion for discovering and showcasing brands.',
  ],
  // First photo goes in the arch, second one overlaps it. Files are in public/about.
  aboutPhotos: [
    {
      src: '/about/IMG_0284.webp',
      alt: 'Chlorine Mae in a plaid jacket, standing in front of dried corn stalks',
    },
    { src: '/about/IMG_0267.webp', alt: 'Chlorine Mae sitting on a hay bale among pumpkins' },
  ],
}

// Slideshow on the phone at the top of the page. Upright photos work best.
// Put them in public/hero-images and add one line each, in the order they should play:
//   { src: '/hero-images/cafe.webp', alt: 'Chlorine Mae holding an iced coffee' },
// Optional framing: position picks the part to keep (across, then down), zoom enlarges it.
export const slides = [
  {
    src: '/hero-images/hero_image.webp',
    alt: 'Chlorine Mae Pobre smiling by the water',
    position: '47% 100%',
    zoom: 1.36,
  },
  {
    src: '/hero-images/IMG_2039.webp',
    alt: 'Chlorine Mae on the steps of a white columned building, in a floral dress',
    position: '78% 80%',
    zoom: 1.7,
  },
  {
    src: '/hero-images/IMG_2033.webp',
    alt: 'Chlorine Mae laughing by the water',
    position: '48% 70%',
    zoom: 1.5,
  },
  {
    src: '/hero-images/IMG_2037.webp',
    alt: 'Chlorine Mae walking past stone steps, smiling',
    position: '70% 51%',
    zoom: 1.7,
  },
]

// Put videos in public/videos and cover pictures in public/images.
// Example: video: '/videos/skincare.mp4', poster: '/images/skincare.jpg'
export const work = [
  { title: 'Video 1', type: 'Unboxing', video: '', poster: '' },
  { title: 'Video 2', type: 'Product demo', video: '', poster: '' },
  { title: 'Video 3', type: 'Talking to camera', video: '', poster: '' },
  { title: 'Video 4', type: 'Day in the life', video: '', poster: '' },
]

// Product photos. Put them in public/images and describe each one in alt.
// Example: { src: '/images/perfume.jpg', alt: 'Perfume bottle on a marble tray' }
export const photos = [
  { src: '', alt: '' },
  { src: '', alt: '' },
  { src: '', alt: '' },
  { src: '', alt: '' },
]

// What she offers, in the order it shows.
// icon picks the drawing: review, day, unbox, closeup, talk, use, compare or photo.
export const servicesNote = 'TikTok and Reels videos, plus product photos'
export const services = [
  { icon: 'review', name: 'Product reviews' },
  { icon: 'day', name: 'Day in the life' },
  { icon: 'unbox', name: 'Unboxings' },
  { icon: 'closeup', name: 'Aesthetic close-ups' },
  { icon: 'talk', name: 'Talking vlogs' },
  { icon: 'use', name: 'Product in use' },
  { icon: 'compare', name: 'Before and afters' },
  { icon: 'photo', name: 'Product photos' },
]

export const contact = {
  email: 'cielle.mae711@gmail.com',
  // Shown in the arch beside her contact details
  photo: {
    src: '/images/footer.webp',
    alt: 'Chlorine Mae smiling in a cream beanie and burgundy coat, with a lit Christmas tree behind her',
  },
  // Full links, e.g. 'https://www.tiktok.com/@name'. The page shows the @name from each.
  // Empty ones stay hidden.
  socials: [
    { name: 'TikTok', url: 'https://www.tiktok.com/@ci.elle11' },
    { name: 'Instagram', url: '' },
  ],
}
