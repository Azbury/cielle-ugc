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
    // DRAFT: rewrite this in her own words.
    'I’m Chlorine Mae, a UGC creator. I plan, film and edit videos made for the way people actually scroll.',
    'You get footage that’s ready to post on your own channels or run as an ad.',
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

// DRAFT: keep only what she really offers.
export const services = [
  { name: 'Unboxings', detail: 'First look, packaging and first reaction, filmed in one sitting.' },
  { name: 'Product demos', detail: 'How it works and what it looks like in use, close up.' },
  {
    name: 'Talking to camera',
    detail: 'A scripted or loose piece about why the product is useful.',
  },
  { name: 'Product photos', detail: 'Stills shot alongside the video, for posts and listings.' },
]

export const contact = {
  email: '',
  // Full links, e.g. 'https://www.tiktok.com/@name'. Empty ones stay hidden.
  socials: [
    { name: 'TikTok', url: '' },
    { name: 'Instagram', url: '' },
  ],
}
