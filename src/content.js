// Everything Chlorine Mae might want to change lives in this file.
// Anything left as '' shows a marked placeholder (or stays hidden) on the site.

export const profile = {
  handle: 'Ci Elle',
  firstName: 'Chlorine',
  restOfName: 'Mae Pobre',
  role: 'UGC creator',
  intro:
    'Creating authentic, engaging content that makes people stop scrolling and start connecting',
  // Put the photo in public/images, then write e.g. '/images/chlorine.jpg'
  photo: '/images/IMG_2031.jpeg',
  about: [
    // DRAFT: rewrite this in her own words.
    'I’m Chlorine Mae, a UGC creator. I plan, film and edit videos made for the way people actually scroll.',
    'You get footage that’s ready to post on your own channels or run as an ad.',
  ],
}

// Put videos in public/videos and cover pictures in public/images.
// Example: video: '/videos/skincare.mp4', poster: '/images/skincare.jpg'
export const work = [
  { title: 'Video 1', type: 'Unboxing', video: '', poster: '' },
  { title: 'Video 2', type: 'Product demo', video: '', poster: '' },
  { title: 'Video 3', type: 'Talking to camera', video: '', poster: '' },
  { title: 'Video 4', type: 'Day in the life', video: '', poster: '' },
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
