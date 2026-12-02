/* ============ EDIT THIS FILE to change the whole website ============ */
export const site = {
  name: 'Noor Halvorsen',
  role: 'Landscape & Travel Photographer',
  location: 'Tromsø, Norway',
  email: 'hello@noorhalvorsen.example',
  phone: '+47 900 00 000',
  whatsapp: '4790000000',            // international format, digits only
  whatsappHello: 'Hi Noor, I found your website and would like to talk about a shoot.',
  hours: 'Mon–Fri, 9:00–17:00 (CET)',
  social: [['Instagram', 'https://www.instagram.com/'], ['Vimeo', 'https://vimeo.com/'], ['YouTube', 'https://www.youtube.com/']],
  formEndpoint: '',                  // optional: Formspree/Basin URL to post the form directly
  nav: [['Home', 'index.html'], ['Work', 'work.html'], ['Videos', 'videos.html'], ['About', 'about.html'], ['Clients', 'clients.html'], ['Contact', 'contact.html']]
};

export const intro = {
  line: 'I photograph mountains, coastlines and the *quiet hours* in between.',
  text: 'Thirteen years of landscape and travel photography for outdoor brands, magazines and tourism boards across 40 countries. Based in northern Norway, available worldwide.',
  image: '1470071459604-3b5ec3a7fe05', alt: 'Green highland cliffs under clouds at sunset',
  facts: [['13', 'years shooting'], ['40+', 'countries'], ['120', 'published stories']]
};

/* Photos for the Work page. cat: Landscape | Travel | Night | Editorial */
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
  { id: '1516035069371-29a1b244cc32', t: 'Kit for the cold', place: 'Studio', cat: 'Editorial' }
];

/* Videos stream from YouTube only after the visitor presses play. Replace each `youtube` ID with a real video. */
export const videos = [
  { youtube: '3a7wJKdVCIg', title: 'Eleven dawns above the cloud', kind: 'Expedition film', length: '4:08', poster: '1470071459604-3b5ec3a7fe05', text: 'Thirty-four nights in a bivouac to catch eleven usable mornings.' },
  { youtube: '8GledP4N6n8', title: 'Making of Lake & Larch', kind: 'Behind the scenes', length: '3:20', poster: '1501785888041-af3ef285b470', text: 'Twelve days photographing the lakes of the Dolomites.' },
  { youtube: 'aqz-KE-bpKQ', title: 'Showreel 2025', kind: 'Showreel', length: '1:30', poster: '1519681393784-d120267933ba', text: 'A minute and a half of the year’s work.' }
];

export const skills = [
  ['Landscape photography', 'Light, weather and patience. Dawn starts and multi-day waits.'],
  ['Long-exposure & night', 'Milky Way, aurora and blue-hour work, sharp and clean.'],
  ['Large-format film', 'Medium and large format for fine-art print editions.'],
  ['Colour & retouching', 'Natural grading and careful, honest retouching.'],
  ['Drone (A2 licence)', 'Aerial stills and video, flown legally and safely.'],
  ['Video & time-lapse', 'Short films, behind-the-scenes and time-lapse sequences.']
];

export const services = [
  { t: 'Commissioned shoots', d: 'Campaign and brand photography for outdoor, travel and hospitality clients.', pts: ['Location scouting', 'Shot list and planning', 'Usage licensing included'] },
  { t: 'Editorial & magazines', d: 'Photo essays and travel stories, written and shot by one person.', pts: ['Photo essays', 'Written features', 'Illustrated maps'] },
  { t: 'Fine-art prints', d: 'Limited-edition pigment prints on cotton rag, signed and numbered.', pts: ['Editions of 12', 'Framed or unframed', 'Worldwide shipping'] },
  { t: 'Workshops', d: 'Small-group field workshops on light, patience and composition.', pts: ['Max. 6 guests', 'Lofoten & Dolomites', 'Beginner friendly'] }
];

export const clients = ['Terrain Magazine', 'Dolomiti Tourism Board', 'Fjellheim Outdoor', 'Nordlys Hotels', 'Aurora Air', 'Nordic Trails'];

export const testimonials = [
  { q: 'Noor delivered images we could not have asked for, because we did not know they existed.', a: 'Creative director, outdoor brand' },
  { q: 'Calm on set, fast to deliver, and the pictures sold the destination on their own.', a: 'Marketing lead, tourism board' }
];

/* Client work: each opens its own page */
export const work = [
  { slug: 'dolomiti-tourism', client: 'Dolomiti Tourism Board', title: 'Lakes of the Dolomites', year: '2024', place: 'South Tyrol, Italy', type: 'Campaign',
    cover: '1476514525535-07fb3b4ae5f1', alt: 'Wooden boat on a turquoise alpine lake',
    brief: 'A year-round campaign showing that the Dolomites are lovely in every season, not just a summer postcard.',
    did: ['Location scouting', '12 days on location', '86 final images', 'Full retouching'],
    result: 'Bookings rose 27% year on year. The images now run across print, digital and out-of-home.',
    images: [['1476514525535-07fb3b4ae5f1', 'Lago di Braies, 6:10 am'], ['1501785888041-af3ef285b470', 'Turquoise shallows']] },
  { slug: 'terrain-magazine', client: 'Terrain Magazine', title: 'The Long Road', year: '2023', place: 'Utah & Arizona, USA', type: 'Magazine essay',
    cover: '1500530855697-b586d89ba3ee', alt: 'Empty road through red desert rock',
    brief: 'Photograph the American West without a single person in the frame. The roads turned out to be the story.',
    did: ['Photo essay, 12 pages', 'Written feature', '9 days, 2,600 km'],
    result: 'Cover story of the autumn issue, printed at 85,000 copies.',
    images: [['1500530855697-b586d89ba3ee', 'Road to nowhere'], ['1473445730015-841f29a9490b', 'Storm over the highway']] },
  { slug: 'nordlys-hotels', client: 'Nordlys Hotels', title: 'Polar Night', year: '2022', place: 'Svalbard, Norway', type: 'Hospitality',
    cover: '1519681393784-d120267933ba', alt: 'Milky Way over a snowy mountain',
    brief: 'Winter imagery for a hotel group, showing what the dark season really looks like.',
    did: ['Night photography', 'Time-lapse', '40 nights on location'],
    result: 'Used on the hotel’s website, brochures and in-room displays.',
    images: [['1519681393784-d120267933ba', 'Milky Way over the fjord'], ['1506905925346-21bda4d32df4', 'Blue hour above the cloud']] },
  { slug: 'fjellheim-outdoor', client: 'Fjellheim Outdoor', title: 'Summit Season', year: '2021', place: 'Carpathians, Romania', type: 'Brand campaign',
    cover: '1469474968028-56623f02e42e', alt: 'A lone hiker on a rocky summit',
    brief: 'Spring and autumn campaign imagery for a hiking gear brand, shot on real summits with real hikers.',
    did: ['Campaign photography', 'Retouching', 'Social cut-downs'],
    result: 'Delivered 60 images in six weeks, used in catalogue, web and retail.',
    images: [['1469474968028-56623f02e42e', 'The summit alone'], ['1470071459604-3b5ec3a7fe05', 'Highland morning']] }
];
