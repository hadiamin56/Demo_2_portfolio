/* ============ EDIT THIS FILE to change the whole website ============ */
export const site = {
  name: 'Ishfaq Ahmad',
  role: 'Cinematic Videography | Kashmir',
  location: 'Kashmir, India',
  email: 'hello@ishfaqahmad.example',  // placeholder: replace with a real address
  phone: '+91 96226 35512',
  whatsapp: '919622635512',            // international format, digits only (+91 assumed for India)
  whatsappHello: 'Hi Ishfaq, I found your website and would like to book a shoot.',
  hours: 'DM for bookings & collaborations',
  handle: '@mahi.ishu.77',
  social: [['Instagram', 'https://www.instagram.com/mahi.ishu.77/'], ['YouTube', 'https://www.youtube.com/@mahi.ishu.77'], ['Facebook', 'https://www.facebook.com/Ishuphotography77']],
  formEndpoint: '',                  // optional: Formspree/Basin URL to post the form directly
  nav: [['Home', 'index.html'], ['Work', 'work.html'], ['Videos', 'videos.html'], ['About', 'about.html'], ['Clients', 'clients.html'], ['Contact', 'contact.html']]
};

export const intro = {
  line: 'I film Kashmir’s *mountains*, couples and journeys like cinema.',
  text: 'Cinematic videographer and photographer from Kashmir, shooting adventure, couple, travel and pre-wedding films. A reel creator with a 300K Instagram community, available for bookings and collaborations.',
  bio: 'Kashmir’s meadows, lakes and snow are my studio. I shoot with a gimbal-first, cinematic eye, so every reel, pre-wedding film and travel story feels like a short movie. Send me a DM for bookings and collaborations.',
  photo: 'img/ishfaq-about.jpg', alt: 'Ishfaq Ahmad with his gimbal, Instagram 300K followers card',
  facts: [['300K', 'Instagram followers'], ['2,101', 'posts & reels'], ['5M+', 'insights reach']]
};

/* Photos for the Work page (placeholders: replace with Ishfaq's own frames). cat: Landscape | Travel | Night | Editorial */
export const photos = [
  { id: '1506905925346-21bda4d32df4', t: 'Above the cloud', place: 'Lofoten, Norway', cat: 'Landscape' },
  { id: '1476514525535-07fb3b4ae5f1', t: 'Lake Braies', place: 'South Tyrol, Italy', cat: 'Travel' },
  { id: '1519681393784-d120267933ba', t: 'Milky Way over the fjord', place: 'Svalbard, Norway', cat: 'Night' },
  { id: '1500530855697-b586d89ba3ee', t: 'Road to nowhere', place: 'Utah, USA', cat: 'Travel' },
  { id: '1469474968028-56623f02e42e', t: 'The summit alone', place: 'Carpathians, Romania', cat: 'Landscape' },
  { id: '1501785888041-af3ef285b470', t: 'Turquoise shallows', place: 'Dolomites, Italy', cat: 'Travel' },
  { id: '1470071459604-3b5ec3a7fe05', t: 'Highland morning', place: 'Isle of Skye, UK', cat: 'Landscape' },
  { id: '1473445730015-841f29a9490b', t: 'Storm over the highway', place: 'Arizona, USA', cat: 'Landscape' },
  { id: '1500462918059-b1a0cb512f1d', t: 'Neon corridor', place: 'Bangkok, Thailand', cat: 'Editorial' },
  { id: '1493863641943-9b68992a8d07', t: 'Street, 6 pm', place: 'Chiang Mai, Thailand', cat: 'Editorial' },
  { id: '1452587925148-ce544e77e70d', t: 'Field notes', place: 'Studio', cat: 'Editorial' },
  { id: '1516035069371-29a1b244cc32', t: 'Kit for the cold', place: 'Studio', cat: 'Editorial' },
  { id: '1518780664697-55e3ad937233', t: 'The red house', place: 'Faroe Islands', cat: 'Landscape' }
];

/* YouTube Shorts: each loads from YouTube only after the visitor presses play. Add a Short by adding its ID (the part after /shorts/). */
export const videos = [
  { youtube: '1xneBfmGg4g', title: 'Short 01', kind: 'YouTube Short' },
  { youtube: 'RZM9iJswF5M', title: 'Short 02', kind: 'YouTube Short' },
  { youtube: 'pE_yjgFl9IM', title: 'Short 03', kind: 'YouTube Short' },
  { youtube: 'D9qE8kD-U0I', title: 'Short 04', kind: 'YouTube Short' },
  { youtube: 'wm4zkrrqt0w', title: 'Short 05', kind: 'YouTube Short' },
  { youtube: '4ysJGLPqPnM', title: 'Short 06', kind: 'YouTube Short' }
];

export const skills = [
  ['Cinematic videography', 'Story-first films with smooth gimbal movement and a movie-like grade.'],
  ['Reels & short-form', 'Reels and Shorts made to stop the scroll and hold attention.'],
  ['Pre-wedding & couple films', 'Romantic, natural films of couples in Kashmir’s best locations.'],
  ['Adventure & travel', 'Treks, rides and journeys filmed as they actually feel.'],
  ['Colour grading', 'Clean, cinematic colour tuned to each location and light.'],
  ['Photography', 'Portraits, couples and landscapes, delivered alongside the films.']
];

export const services = [
  { t: 'Adventure films', img: '1551632811-561732d1e306', alt: 'Trekkers walking a mountain trail toward snow peaks', d: 'Cinematic videos of treks, rides and mountain journeys across Kashmir.', pts: ['Gimbal-smooth footage', 'Colour graded', 'Reels and long form'] },
  { t: 'Couple shoots', img: '1494774157365-9e04c6720e47', alt: 'Silhouette of a couple embracing at sunset', d: 'Relaxed, romantic films and photos of couples in meadows, lakes and snow.', pts: ['Location suggestions', 'Natural direction', 'Reel + photo set'] },
  { t: 'Travel films', img: '1501555088652-021faa106b9b', alt: 'Traveller with a backpack walking through a green mountain valley', d: 'Destination stories for travellers, hotels and tourism brands.', pts: ['Storyboarded edits', 'Reels and Shorts', 'Brand collaborations'] },
  { t: 'Pre-wedding & wedding shoots', img: '1537633552985-df8429e8048b', alt: 'Bride and groom embracing under a veil by the water', d: 'Cinematic pre-wedding films and wedding coverage, shot to be rewatched for years.', pts: ['Teaser reel', 'Full cinematic film', 'Photo highlights'] }
];

export const clients = ['Terrain Magazine', 'Dolomiti Tourism Board', 'Fjellheim Outdoor', 'Nordlys Hotels', 'Aurora Air', 'Nordic Trails'];

export const testimonials = [
  { q: 'Ishfaq delivered images we could not have asked for, because we did not know they existed.', a: 'Creative director, outdoor brand' },
  { q: 'Calm on set, fast to deliver, and the pictures sold the destination on their own.', a: 'Marketing lead, tourism board' }
];

/* Client work: each opens its own page */
export const work = [
  { slug: 'dolomiti-tourism', stat: ['+27%', 'bookings, year on year'], client: 'Dolomiti Tourism Board', title: 'Lakes of the Dolomites', year: '2024', place: 'South Tyrol, Italy', type: 'Campaign',
    cover: '1476514525535-07fb3b4ae5f1', alt: 'Wooden boat on a turquoise alpine lake',
    brief: 'A year-round campaign showing that the Dolomites are lovely in every season, not just a summer postcard.',
    did: ['Location scouting', '12 days on location', '86 final images', 'Full retouching'],
    result: 'Bookings rose 27% year on year. The images now run across print, digital and out-of-home.',
    images: [['1476514525535-07fb3b4ae5f1', 'Lago di Braies, 6:10 am'], ['1501785888041-af3ef285b470', 'Turquoise shallows']] },
  { slug: 'terrain-magazine', stat: ['85k', 'copies, cover story'], client: 'Terrain Magazine', title: 'The Long Road', year: '2023', place: 'Utah & Arizona, USA', type: 'Magazine essay',
    cover: '1500530855697-b586d89ba3ee', alt: 'Empty road through red desert rock',
    brief: 'Photograph the American West without a single person in the frame. The roads turned out to be the story.',
    did: ['Photo essay, 12 pages', 'Written feature', '9 days, 2,600 km'],
    result: 'Cover story of the autumn issue, printed at 85,000 copies.',
    images: [['1500530855697-b586d89ba3ee', 'Road to nowhere'], ['1473445730015-841f29a9490b', 'Storm over the highway']] },
  { slug: 'nordlys-hotels', stat: ['40', 'nights on location'], client: 'Nordlys Hotels', title: 'Polar Night', year: '2022', place: 'Svalbard, Norway', type: 'Hospitality',
    cover: '1519681393784-d120267933ba', alt: 'Milky Way over a snowy mountain',
    brief: 'Winter imagery for a hotel group, showing what the dark season really looks like.',
    did: ['Night photography', 'Time-lapse', '40 nights on location'],
    result: 'Used on the hotel’s website, brochures and in-room displays.',
    images: [['1519681393784-d120267933ba', 'Milky Way over the fjord'], ['1506905925346-21bda4d32df4', 'Blue hour above the cloud']] },
  { slug: 'fjellheim-outdoor', stat: ['60', 'images in six weeks'], client: 'Fjellheim Outdoor', title: 'Summit Season', year: '2021', place: 'Carpathians, Romania', type: 'Brand campaign',
    cover: '1469474968028-56623f02e42e', alt: 'A lone hiker on a rocky summit',
    brief: 'Spring and autumn campaign imagery for a hiking gear brand, shot on real summits with real hikers.',
    did: ['Campaign photography', 'Retouching', 'Social cut-downs'],
    result: 'Delivered 60 images in six weeks, used in catalogue, web and retail.',
    images: [['1469474968028-56623f02e42e', 'The summit alone'], ['1470071459604-3b5ec3a7fe05', 'Highland morning']] }
];

/* ---- Homepage content ---- */
export const hero = {
  hello: "Hi, I'm Ishfaq",
  title: ['Cinematic', 'Videography'],
  cta: 'Book a shoot',
  quote: 'Adventure, couple, travel and pre-wedding films from Kashmir, shot to feel like cinema and made to be rewatched.',
  sig: 'Ishfaq',
  status: ['Taking bookings', 'DM to book'],
  lives: ['Based in', 'Kashmir']
};

export const ticker = ['Cinematic videography', 'Kashmir', 'Adventure', 'Couple shoots', 'Travel films', 'Pre-wedding', 'Wedding shoots', 'Reels', 'Gimbal shots', 'Colour grading'];

export const stats = [['300K', 'Instagram followers'], ['2,101', 'Posts & reels shared'], ['5M+', 'Insights reach']];

export const process = [
  ['Brief', 'A call or a message. We agree the story, the places, the deadline and how the pictures will be used.'],
  ['Scout', 'I research light, weather and access, then send a shot list and a plan B for bad skies.'],
  ['Shoot', 'Early starts, long waits, light kit. I work quietly and alone, or with a small crew if you need one.'],
  ['Deliver', 'A first selection in 48 hours, final graded files in a week, with licensing in writing.']
];

export const kit = [
  ['Camera', 'Cinema-ready mirrorless body'],
  ['Gimbal', 'Smooth, flowing handheld movement'],
  ['Glass', 'Wide to tele, fast primes'],
  ['Audio', 'Clean ambient and voice sound'],
  ['Edit', 'Cinematic grade and sound design'],
  ['Cold', 'Gear ready for Kashmir’s snow and wind']
];

export const packages = [
  { n: 'Half day', p: 'from ₹8,000', d: 'One location, one story.', pts: ['Up to 4 hours on site', '1 cinematic reel', '20 edited photos'] },
  { n: 'Full day', p: 'from ₹15,000', d: 'The one most clients choose.', pts: ['Up to 10 hours on site', 'Cinematic film + 2 reels', '45 edited photos', 'Delivery in 48 hours'], hot: true },
  { n: 'Pre-wedding / Campaign', p: 'Custom', d: 'Multi-day, multi-location.', pts: ['Scouting and planning', 'Teaser reel + full film', 'Photo highlights', 'Extra crew on request'] }
];

export const faqs = [
  ['Do you travel?', 'Yes. I am based in Kashmir and shoot across the valley and beyond. Travel is quoted at cost, with no mark-up.'],
  ['How quickly will I get the pictures?', 'A first selection within 48 hours and final graded files within a week, sooner for urgent editorial work.'],
  ['What about licensing?', 'Every quote states exactly where, how long and in what media the images can be used. Extensions are simple and priced up front.'],
  ['How do I book a shoot?', 'Send a DM on Instagram (@mahi.ishu.77), call or message on WhatsApp. Share the date, location and the kind of shoot, and I will reply with a plan and quote.'],
  ['What if the weather is bad?', 'It usually is, at first. I plan extra days and a plan B for every shoot, and I do not charge for waiting out a storm.']
];
